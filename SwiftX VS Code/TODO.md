# TODO - Food Cart Page Refactor

- [x] Inspect current `foodxcartpage.html`, `foodxcartpage.css`, `foodxcartpage.js` (structure + functions)
- [x] Plan: move cart-item markup currently embedded in JS into HTML (template/skeleton)

- [ ] Update `index.html/foodxcartpage.html`:
  - [ ] Add template container(s) for cart item card and empty-cart state
  - [ ] Keep existing skeleton ids/classes used by JS (`#cart-items-list`, `#cart-total-price`, `#checkout-btn`, `.back-circle`)

- [ ] Update `style.css/foodxcartpage.css`:
  - [ ] Keep/organize design rules for classes used by the templates (`cart-card`, `checkout-btn`, `price-red`, etc.)
- [x] Update `script.js/foodxcartpage.js`:
  - [x] Remove large HTML strings for cart item
  - [x] Use HTML template/skeleton from the page to render items
  - [x] Keep logic intact: totals, qty +/- , delete, checkout guard, back button
- [ ] Run quick sanity check by opening `index.html/foodxcartpage.html` in browser
- [ ] Confirm no broken selectors/functions


