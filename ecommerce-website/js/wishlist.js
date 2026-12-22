function wishlistIds() {
  return MONO.store.get("mono_wishlist", []);
}
function toggleWishlist(id) {
  if (!MONO.currentUser()) {
    MONO.toast("Please sign in to use your wishlist");
    setTimeout(() => (location.href = "login.html"), 700);
    return;
  }
  const ids = wishlistIds(),
    index = ids.indexOf(String(id));
  if (index >= 0) ids.splice(index, 1);
  else ids.push(String(id));
  MONO.store.set("mono_wishlist", ids);
  MONO.toast(index >= 0 ? "Removed from wishlist" : "Saved to wishlist");
  document
    .querySelectorAll(`[data-wishlist="${id}"]`)
    .forEach((b) => b.classList.toggle("active", ids.includes(String(id))));
}
window.toggleWishlist = toggleWishlist;
