export const local = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/,'')}/${path.replace(/^\//,'')}`;
export const link = (path:string) => /^(https?:|mailto:|#)/.test(path) ? path : local(path);
