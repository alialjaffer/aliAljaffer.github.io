/**
 * Gives each page one address, before the analytics and the comments read it.
 * Both count `/page` and `/page/` as two. GitHub also sends people back from
 * the sign-in for comments with a key in the address: that is stored where
 * Giscus looks for it, and they land at the comments again.
 */
export const CLEAN_ADDRESS = `try{const u=new URL(location.href),k=u.searchParams.get("giscus");if(k){u.searchParams.delete("giscus");u.hash="comments"}if(!/\\/$|\\.\\w+$/.test(u.pathname))u.pathname+="/";if(u.href!==location.href)history.replaceState(null,"",u.href);if(k)localStorage.setItem("giscus-session",JSON.stringify(k))}catch{}`;
