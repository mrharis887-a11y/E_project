document.getElementById('header').innerHTML+=
`

<section id="header">
    <a href="#" class="icon"><i class="fa-solid fa-feather-pointed"></i>Liberty Electronics</a>
    <div>
        <ul id="navbar">
        <li><a href="/index.html">Home</a></li>
            
            <!-- Product Dropdown -->
            <li class="dropdown">
                <a href="#">Products <i class="fa-solid fa-chevron-down"></i></a>
                <ul class="dropdown-menu">
                    <li><a href="#">Laptops</a></li>
                    <li><a href="/product/Smartphone.html">Mobiles</a></li>
                    <li><a href="#">Accessories</a></li>
                    <li><a href="#">Gaming</a></li>
                </ul>
            </li>
            
            <!-- Brands Dropdown -->
            <li class="dropdown">
                <a href="#">Brands <i class="fa-solid fa-chevron-down"></i></a>
                <ul class="dropdown-menu">
                    <li><a href="#">Apple</a></li>
                    <li><a href="#">Samsung</a></li>
                    <li><a href="#">Sony</a></li>
                    <li><a href="#">Dell</a></li>
                    <li><a href="#">View All</a></li>
                </ul>
            </li>
            
            <li><a href="/deals.html">Deals</a></li>
            <li><a href="/compare.html">Compare</a></li>
            <li><a href="/contact.html">Contact</a></li>
            <li><a href="/about.html">About</a></li>
            
            <!-- Search Bar & Cart -->
            <li class="search-cart">
                <input type="text" placeholder="Search products...">
                <a href="cart.html"><i class="fa-solid fa-cart-shopping"></i></a>
            </li>
        </ul>
    </div>
</section>
`