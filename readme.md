# PROJECT: Build a Modern E-commerce Website Using HTML, CSS, and Vanilla JavaScript

I want you to build a complete, modern, professional, and fully functional e-commerce website.

## 1. TECHNOLOGIES (VERY IMPORTANT)

Use ONLY:

- HTML5 for the website structure.
- CSS3 for styling and responsive design.
- Vanilla JavaScript for all functionality.

STRICT RULES:
- Do NOT use React.
- Do NOT use Vue or Angular.
- Do NOT use Next.js.
- Do NOT use Tailwind CSS.
- Do NOT use Bootstrap.
- Do NOT use jQuery.
- Do NOT use any JavaScript frameworks or libraries.
- Do NOT use a backend or database.
- Use localStorage to store demo user accounts, login sessions, cart items, and orders.

The entire project must be built with plain HTML, CSS, and JavaScript.

## 2. DESIGN AND APPEARANCE

Create a modern, elegant e-commerce website with a black-and-white color scheme.

The design should have:
- A clean white background.
- Black text and buttons.
- Minimalist styling.
- Beautiful product cards.
- Smooth hover effects and transitions.
- Modern typography.
- Professional spacing and layouts.
- Fully responsive design for mobile, tablet, and desktop.

The website should look like a real professional online shopping store.

## 3. HOMEPAGE

Create a homepage containing:

- Navigation bar.
- Website logo or brand name.
- Home, Shop, About, and Contact links.
- Sign In button.
- Sign Up button.
- Shopping cart icon with an item counter.
- Attractive hero section with a welcome message.
- Shop Now button.
- Featured products section.
- All products section.
- Footer.

Each product card should display:
- Product image.
- Product name.
- Product price.
- Short description.
- View Details button.
- Add to Cart button.

Use realistic sample products and product images.

## 4. DEMO SIGN UP AND LOGIN

Create a working frontend-only authentication system.

### Sign Up Page

Users should be able to register with:
- Full name.
- Email address.
- Password.
- Confirm password.

Requirements:
- Validate all input fields.
- Check email format.
- Check password requirements.
- Make sure passwords match.
- Prevent duplicate email registration.
- Save registered accounts in localStorage.
- Show a successful registration message.
- Redirect users to the login page after registration.

### Sign In Page

Users should log in using:
- Registered email.
- Password.

Requirements:
- Check the entered credentials against registered demo accounts.
- Show an error if credentials are incorrect.
- Redirect successful users to the homepage.
- Display the logged-in user's name in the navigation bar.
- Replace Sign In and Sign Up buttons with a Logout button.
- Keep users logged in after refreshing the browser.

This is only a demonstration. No real authentication or backend is required.

## 5. SHOPPING CART

Create a fully functional shopping cart.

Users should be able to:
- Add products to their cart.
- View cart items.
- Increase product quantities.
- Decrease product quantities.
- Remove products.
- View individual product prices.
- View the total cart price.
- See the total number of cart items.
- Continue shopping.
- Proceed to checkout.

Store cart information in localStorage so it remains available after refreshing the browser.

Only logged-in users should be allowed to add products to their cart.

If a guest clicks Add to Cart, display a message asking them to sign in or register.

## 6. PRODUCT DETAILS

Create a product details page.

When a user clicks View Details, display:
- Large product image.
- Product name.
- Full product description.
- Product price.
- Quantity selector.
- Add to Cart button.
- Related products.

Use JavaScript to dynamically display the selected product.

## 7. CHECKOUT PAGE

Create a demo checkout page with:
- Customer name.
- Email address.
- Phone number.
- Delivery address.
- Order summary.
- Product quantities.
- Total amount.
- Place Order button.

When the user clicks Place Order:
- Validate all required information.
- Generate a unique demo order number.
- Display an order success message.
- Save the order in localStorage.
- Clear the shopping cart.
- Provide a button to return to the homepage.

Do not integrate any real payment gateway.

## 8. OTHER FEATURES

Include the following:

- Product search functionality.
- Product category filtering.
- Wishlist functionality.
- Order history for logged-in users.
- Success and error notifications.
- Mobile-friendly navigation menu.
- Logout functionality.
- Empty cart message.
- Loading and hover effects where appropriate.

## 9. PROJECT FILE STRUCTURE

Organize the project using the following structure:

ecommerce-website/
│
├── index.html
├── shop.html
├── product.html
├── login.html
├── signup.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
├── orders.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── products.js
│   ├── cart.js
│   ├── checkout.js
│   └── wishlist.js
│
└── images/
    └── product images

You can add other files if necessary, but keep the project organized.

## 10. JAVASCRIPT FUNCTIONALITY

Use Vanilla JavaScript to handle:
- Navigation between pages.
- Form validation.
- User registration.
- User login and logout.
- localStorage management.
- Product rendering.
- Product searching.
- Category filtering.
- Adding and removing cart items.
- Cart quantity management.
- Automatic price calculations.
- Wishlist management.
- Checkout processing.
- Order history.

Ensure that shared functionality works across all HTML pages.

## 11. FINAL REQUIREMENTS

I do not want a static website or just a visual design.

I want a complete, working frontend e-commerce website.

All buttons, navigation links, forms, and shopping features must work correctly.

Before completing the project:

1. Test user registration.
2. Test user login.
3. Test logout.
4. Test adding products to cart.
5. Test updating product quantities.
6. Test removing products.
7. Test the checkout process.
8. Test order history.
9. Test localStorage persistence.
10. Test the website on mobile and desktop.
11. Fix all JavaScript errors and broken links.

Start by creating the complete project folder and all necessary files.

Build the website one page at a time, connect all the pages using HTML links and JavaScript, and ensure they share the same styling and functionality.

Do not stop after creating the homepage. Finish the entire project.

IMPORTANT: Use ONLY HTML, CSS, and Vanilla JavaScript. No frameworks, no libraries, and no backend.