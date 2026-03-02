let totalBalance = 0;

function addExpense() {
    // 1. Grab the inputs
    const nameInput = document.getElementById('itemName');
    const qtyInput = document.getElementById('itemAmount'); 
    const priceInput = document.getElementById('itemPrice');
    const balanceDisplay = document.getElementById('balance');
    const listContainer = document.getElementById('itemList');

    // 2. Convert values to numbers
    const nameValue = nameInput.value.trim();
    const qtyValue = parseInt(qtyInput.value);
    const priceValue = parseFloat(priceInput.value);

    // 3. Validation Rule: No numbers in the Name
    const hasNumbers = /\d/.test(nameValue);
    if (hasNumbers) {
        alert("Error: Item name cannot contain numbers!");
        return;
    }

    // 4. Validation: Check if inputs are valid
    if (nameValue !== "" && qtyValue > 0 && priceValue > 0) {
        // Calculate total for this specific entry
        const itemTotalCost = qtyValue * priceValue;
        
        // Update the running grand total
        totalBalance += itemTotalCost;
        balanceDisplay.innerText = "₱" + totalBalance.toFixed(2);

        // 5. Add to the visual list
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span><strong>${qtyValue}x</strong> ${nameValue}</span> 
            <span>₱${itemTotalCost.toFixed(2)}</span>
        `;
        listContainer.appendChild(listItem);

        // 6. Clear boxes for next entry
        nameInput.value = "";
        qtyInput.value = "1";
        priceInput.value = "";
    } else {
        alert("Please enter a valid name, quantity, and price!");
    }
}