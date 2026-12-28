import { deployApi } from './misc';

// Public pages are pre-built, so newly published content appears only after a deploy.
export async function offerDeploy(showToast) {
  if (!window.confirm('Publish ho gaya. Public site par dikhane ke liye abhi deploy chalayein?\n(Kuch minute lagte hain aur ek Netlify build kharch hota hai.)')) {
    showToast('Theek hai. Baad me Publish Queue se Deploy kar sakte ho.');
    return;
  }
  try {
    await deployApi.trigger();
    showToast('Deploy shuru ho gaya. Kuch minute me site par dikhega.');
  } catch (err) {
    showToast(err.message || 'Deploy nahi chala. Publish Queue se try karo.', 'error');
  }
}
