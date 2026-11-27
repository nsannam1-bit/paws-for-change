document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = document.querySelectorAll(".check-item input[type='checkbox']");
  const pledgeBox = document.querySelector(".pledge-check input[type='checkbox']");

  checkboxes.forEach((box) => {
    box.addEventListener("change", () => {
      const checkedCount = document.querySelectorAll(".check-item input[type='checkbox']:checked").length;
      if (checkedCount === checkboxes.length) {
        alert("Thank you! You committed to all 5 everyday actions to protect animals.");
      }
    });
  });

  if (pledgeBox) {
    pledgeBox.addEventListener("change", () => {
      if (pledgeBox.checked) {
        alert("Thank you for taking the Paws for Change Pledge!");
      }
    });
  }
});