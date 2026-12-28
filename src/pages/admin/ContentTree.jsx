import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { fetchTree, buildTreeStructure } from '../../lib/admin/tree';
import { nodesApi } from '../../lib/admin/nodes';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Modal from '../../components/ui/Modal';
import Skeleton from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Icon from '../../components/ui/Icon';

const NODE_TYPES = ['track', 'module', 'phase', 'chapter', 'lesson'];

function StatusDot({ status }) {
  const color = status === 'published' ? 'var(--accent)' : status === 'archived' ? '#f56565' : 'var(--text3)';
  return <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: color, display: 'inline-block', flexShrink: 0 }} />;
}

function SortableTreeItem({ node, depth, selectedId, onSelect, expandedIds, onToggleExpand, onAction }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: node.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    paddingLeft: `${depth * 18 + 8}px`,
  };
  const expanded = expandedIds.has(node.id);

  return (
    <div ref={setNodeRef} style={style}>
      <div className={`admin-tree-item${node.id === selectedId ? ' selected' : ''}`} onClick={() => onSelect(node)}>
        <span {...attributes} {...listeners} style={{ cursor: 'grab', color: 'var(--text3)' }} title="Drag to reorder">
          ⠿
        </span>
        {node.children?.length > 0 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
            style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', width: '14px' }}
          >
            {expanded ? '▾' : '▸'}
          </button>
        )}
        {!node.children?.length && <span style={{ width: '14px' }} />}
        <StatusDot status={node.status} />
        <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.title}</span>
        <span style={{ fontSize: '.68rem', color: 'var(--text3)', textTransform: 'uppercase' }}>{node.type}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAction(node);
          }}
          style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', padding: '2px 6px' }}
          aria-label="Node actions"
        >
          ⋯
        </button>
      </div>
      {expanded && node.children?.length > 0 && (
        <SortableContext items={node.children.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {node.children.map((child) => (
            <SortableTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
              expandedIds={expandedIds}
              onToggleExpand={onToggleExpand}
              onAction={onAction}
            />
          ))}
        </SortableContext>
      )}
    </div>
  );
}

// One DndContext handles the WHOLE tree, but reordering only takes
// effect between siblings that share a parentId (see handleDragEnd) —
// cross-parent re-parenting goes through the "Move to" dialog instead,
// which is explicit and avoids accidental subtree moves from a fumbled drag.
function TreeLevel({ nodes, depth, selectedId, onSelect, expandedIds, onToggleExpand, onAction }) {
  const ids = nodes.map((n) => n.id);
  return (
    <SortableContext items={ids} strategy={verticalListSortingStrategy}>
      {nodes.map((node) => (
        <div key={node.id}>
          <SortableTreeItem
            node={node}
            depth={depth}
            selectedId={selectedId}
            onSelect={onSelect}
            expandedIds={expandedIds}
            onToggleExpand={onToggleExpand}
            onAction={onAction}
          />
        </div>
      ))}
    </SortableContext>
  );
}

export default function ContentTree() {
  const { role } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [flatNodes, setFlatNodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sizeWarning, setSizeWarning] = useState(false);
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [selectedId, setSelectedId] = useState(null);
  const [actionNode, setActionNode] = useState(null);
  const [addParent, setAddParent] = useState(undefined); // undefined = closed, null = root
  const [addTitle, setAddTitle] = useState('');
  const [addType, setAddType] = useState('module');
  const [moveNode, setMoveNode] = useState(null);
  const [confirmArchive, setConfirmArchive] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { nodes, sizeWarning: warn } = await fetchTree();
      setFlatNodes(nodes);
      setSizeWarning(!!warn);
    } catch {
      showToast('Content tree load nahi ho paaya.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const tree = useMemo(() => buildTreeStructure(flatNodes.filter((n) => n.status !== 'archived')), [flatNodes]);
  const archivedNodes = useMemo(() => flatNodes.filter((n) => n.status === 'archived'), [flatNodes]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDragEnd = async ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const activeNode = flatNodes.find((n) => n.id === active.id);
    const overNode = flatNodes.find((n) => n.id === over.id);
    if (!activeNode || !overNode || activeNode.parentId !== overNode.parentId) {
      showToast('Sirf ek hi level ke andar drag-drop se reorder hota hai. Doosre parent me le jaane ke liye "Move to" use karo.');
      return;
    }
    const siblings = flatNodes.filter((n) => n.parentId === activeNode.parentId).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const oldIndex = siblings.findIndex((n) => n.id === active.id);
    const newIndex = siblings.findIndex((n) => n.id === over.id);
    const reordered = arrayMove(siblings, oldIndex, newIndex);
    const idx = reordered.findIndex((n) => n.id === active.id);
    const beforeId = reordered[idx - 1]?.id || null;
    const afterId = reordered[idx + 1]?.id || null;

    // Optimistic local update so the drag feels instant.
    setFlatNodes((prev) => prev.map((n) => (n.id === active.id ? { ...n, order: (n.order ?? 0) } : n)));
    try {
      await nodesApi.reorder(active.id, { beforeId, afterId });
      load();
    } catch (err) {
      showToast(err.message || 'Reorder fail ho gaya.', 'error');
      load();
    }
  };

  const openAdd = (parentId) => {
    setAddParent(parentId ?? null);
    setAddTitle('');
    setAddType('module');
  };

  const submitAdd = async () => {
    if (!addTitle.trim()) return;
    try {
      const created = await nodesApi.create({ parentId: addParent, nodeType: addType, title: addTitle.trim() });
      showToast('Node ban gaya.');
      setAddParent(undefined);
      await load();
      if (addParent) setExpandedIds((prev) => new Set(prev).add(addParent));
      navigate(`/admin/content/${created.id}`);
    } catch (err) {
      showToast(err.message || 'Node create nahi ho paaya.', 'error');
    }
  };

  const submitMove = async (newParentId) => {
    if (!moveNode) return;
    try {
      await nodesApi.move(moveNode.id, newParentId);
      showToast('Node move ho gaya.');
      setMoveNode(null);
      await load();
    } catch (err) {
      showToast(err.message || 'Move fail ho gaya.', 'error');
    }
  };

  const doDuplicate = async (node) => {
    try {
      await nodesApi.duplicate(node.id);
      showToast('Node duplicate ho gaya.');
      await load();
    } catch (err) {
      showToast(err.message || 'Duplicate fail ho gaya.', 'error');
    }
  };

  const doArchive = async () => {
    await nodesApi.archive(confirmArchive.id);
    showToast('Archived.');
    await load();
  };

  const doRestore = async (node) => {
    try {
      await nodesApi.restore(node.id);
      showToast('Restore ho gaya.');
      await load();
    } catch (err) {
      showToast(err.message || 'Restore fail ho gaya.', 'error');
    }
  };

  const doDelete = async () => {
    await nodesApi.delete(confirmDelete.id);
    showToast('Permanently deleted.');
    await load();
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Content Tree</h1>
        <button type="button" className="btn-primary" onClick={() => openAdd(null)}>
          + Add root item
        </button>
      </div>

      {sizeWarning && (
        <div className="auth-error" style={{ marginBottom: '16px' }}>
          <Icon name="alert" size={13} inline /> meta/tree is getting large (&gt;900KB). Consider sharding into meta/tree_1, tree_2 — see
          netlify/functions/_lib/tree.js.
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} height="32px" />
          ))}
        </div>
      ) : tree.length === 0 ? (
        <EmptyState title="Content tree khaali hai" body="Pehla track ya module add karo." action={<button type="button" className="btn-primary" onClick={() => openAdd(null)}>+ Add root item</button>} />
      ) : (
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '10px' }}>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <TreeLevel
              nodes={tree}
              depth={0}
              selectedId={selectedId}
              onSelect={(n) => setSelectedId(n.id)}
              expandedIds={expandedIds}
              onToggleExpand={toggleExpand}
              onAction={setActionNode}
            />
          </DndContext>
        </div>
      )}

      {archivedNodes.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3 style={{ fontSize: '.85rem', color: 'var(--text3)', marginBottom: '8px' }}>Archived ({archivedNodes.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {archivedNodes.map((n) => (
              <div key={n.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '.84rem', color: 'var(--text3)' }}>
                <span style={{ flex: 1 }}>{n.title}</span>
                <button type="button" className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.76rem' }} onClick={() => doRestore(n)}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Node action menu (as a modal for simplicity/mobile-friendliness) ── */}
      <Modal open={!!actionNode} onClose={() => setActionNode(null)} title={actionNode?.title}>
        {actionNode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Link to={`/admin/content/${actionNode.id}`} className="btn-ghost" onClick={() => setActionNode(null)}>
              Edit
            </Link>
            <button type="button" className="btn-ghost" onClick={() => { openAdd(actionNode.id); setActionNode(null); }}>
              + Add child
            </button>
            <button type="button" className="btn-ghost" onClick={() => { setMoveNode(actionNode); setActionNode(null); }}>
              Move to…
            </button>
            <button type="button" className="btn-ghost" onClick={() => { doDuplicate(actionNode); setActionNode(null); }}>
              Duplicate
            </button>
            {['admin', 'owner'].includes(role) && (
              <button type="button" className="btn-ghost" style={{ color: '#f5a623' }} onClick={() => { setConfirmArchive(actionNode); setActionNode(null); }}>
                Archive
              </button>
            )}
            {['admin', 'owner'].includes(role) && (
              <button type="button" className="btn-ghost" style={{ color: '#f56565' }} onClick={() => { setConfirmDelete(actionNode); setActionNode(null); }}>
                Delete permanently
              </button>
            )}
          </div>
        )}
      </Modal>

      {/* ── Add node modal ── */}
      <Modal open={addParent !== undefined} onClose={() => setAddParent(undefined)} title="Add node">
        <label className="admin-field-label" htmlFor="add-title">
          Title
        </label>
        <input id="add-title" className="admin-input" value={addTitle} onChange={(e) => setAddTitle(e.target.value)} style={{ marginBottom: '12px' }} autoFocus />
        <label className="admin-field-label" htmlFor="add-type">
          Type
        </label>
        <select id="add-type" className="admin-select" value={addType} onChange={(e) => setAddType(e.target.value)} style={{ marginBottom: '16px' }}>
          {NODE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button type="button" className="btn-primary auth-submit" onClick={submitAdd}>
          Create
        </button>
      </Modal>

      {/* ── Move-to dialog ── */}
      <Modal open={!!moveNode} onClose={() => setMoveNode(null)} title={`Move "${moveNode?.title}" to…`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', maxHeight: '320px', overflowY: 'auto', marginBottom: '12px' }}>
          <button type="button" className="admin-tree-item" style={{ width: '100%', textAlign: 'left', border: 'none', background: 'none' }} onClick={() => submitMove(null)}>
            (Root level)
          </button>
          {flatNodes
            .filter((n) => n.status !== 'archived' && n.id !== moveNode?.id)
            .map((n) => (
              <button
                key={n.id}
                type="button"
                className="admin-tree-item"
                style={{ width: '100%', textAlign: 'left', border: 'none', background: 'none' }}
                onClick={() => submitMove(n.id)}
              >
                {n.title} <span style={{ color: 'var(--text3)', fontSize: '.7rem' }}>({n.type})</span>
              </button>
            ))}
        </div>
      </Modal>

      <ConfirmDialog
        open={!!confirmArchive}
        title="Archive this node?"
        body="Ye node aur uske saare children archive ho jaayenge. Baad me restore kiya jaa sakta hai."
        confirmLabel="Archive"
        onConfirm={doArchive}
        onClose={() => setConfirmArchive(null)}
      />
      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete permanently?"
        body="Ye action undo nahi ho sakta. Node aur uske saare children + lesson content hamesha ke liye delete ho jaayenge."
        confirmLabel="Delete permanently"
        danger
        onConfirm={doDelete}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  );
}
export const Component = ContentTree;
