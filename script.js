function setError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearText(id) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = "";
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatIndianCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amount);
}

const registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    let isValid = true;

    clearText("regNameError");
    clearText("regEmailError");
    clearText("regPhoneError");
    clearText("regPasswordError");
    clearText("regConfirmPasswordError");
    clearText("registrationSuccess");

    if (name === "") {
      setError("regNameError", "Name is required.");
      isValid = false;
    }

    if (email === "") {
      setError("regEmailError", "Email is required.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setError("regEmailError", "Enter a valid email.");
      isValid = false;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("regPhoneError", "Enter a valid 10-digit Indian mobile number.");
      isValid = false;
    }

    if (password.length < 6) {
      setError("regPasswordError", "Password must be at least 6 characters.");
      isValid = false;
    }

    if (confirmPassword !== password || confirmPassword === "") {
      setError("regConfirmPasswordError", "Passwords do not match.");
      isValid = false;
    }

    if (isValid) {
      document.getElementById("registrationSuccess").textContent = "Registration successful.";
      registrationForm.reset();
    }
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    let isValid = true;

    clearText("loginEmailError");
    clearText("loginPasswordError");
    clearText("loginSuccess");

    if (email === "") {
      setError("loginEmailError", "Email is required.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      setError("loginEmailError", "Enter a valid email.");
      isValid = false;
    }

    if (password === "") {
      setError("loginPasswordError", "Password is required.");
      isValid = false;
    }

    if (isValid) {
      document.getElementById("loginSuccess").textContent = "Login successful.";
      loginForm.reset();
    }
  });
}

const cartForm = document.getElementById("cartForm");
if (cartForm) {
  cartForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const productName = document.getElementById("productName").value.trim();
    const productPrice = Number(document.getElementById("productPrice").value);
    const productQuantity = Number(document.getElementById("productQuantity").value);
    let isValid = true;

    clearText("productNameError");
    clearText("productPriceError");
    clearText("productQuantityError");

    if (productName === "") {
      setError("productNameError", "Product name is required.");
      isValid = false;
    }

    if (!productPrice || productPrice <= 0) {
      setError("productPriceError", "Enter a valid price in INR.");
      isValid = false;
    }

    if (!productQuantity || productQuantity <= 0) {
      setError("productQuantityError", "Enter a valid quantity.");
      isValid = false;
    }

    if (isValid) {
      const total = productPrice * productQuantity;
      document.getElementById("cartItemText").textContent =
        "Item: " + productName + " | Price: " + formatIndianCurrency(productPrice) + " | Quantity: " + productQuantity;
      document.getElementById("cartTotalText").textContent =
        "Total: " + formatIndianCurrency(total);
      cartForm.reset();
    }
  });
}
