// Update the mobile cart count
function updateMobileCartCount() {
  const currentCart = JSON.parse(localStorage.getItem("minercom_cart")) || [];
  const cartCount = currentCart.reduce((total, item) => total + item.quantity, 0);

  const mobileCartBadge = document.querySelector("#mobileCartCount");
  if (mobileCartBadge) {
    mobileCartBadge.textContent = cartCount;
    mobileCartBadge.style.display = cartCount > 0 ? "inline" : "none";
  }
}

// Update both cart counts when page loads
document.addEventListener("DOMContentLoaded", function () {
  updateMobileCartCount();

  // Also update the existing cart count function to update both badges
  const originalUpdateCartCount = window.updateCartCount;
  window.updateCartCount = function () {
    if (originalUpdateCartCount) originalUpdateCartCount();
    updateMobileCartCount();
  };

  // Listen for storage changes (for cross-tab updates)
  window.addEventListener('storage', function(e) {
    if (e.key === 'minercom_cart') {
      updateMobileCartCount();
    }
  });

  // Clean up the stray "setItem" entry that an older version of this file stored
  localStorage.removeItem('setItem');

  // Catch cart changes made in this tab. This must be patched on the prototype:
  // assigning to localStorage.setItem only creates a stored item called "setItem".
  const originalSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    originalSetItem.apply(this, arguments);
    if (key === 'minercom_cart') {
      setTimeout(updateMobileCartCount, 0);
    }
  };
});
