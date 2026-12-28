// Certificate ID format, shared by the server and the verify page. No 0/O or 1/I, to avoid typing mistakes.
export const ID_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const CERT_ID = new RegExp(`^CD(-[${ID_ALPHABET}]{4}){3}$`);
