// // Add functionality for buttons like Print Recipe and Rate Recipe

// document.querySelectorAll('.print-btn').forEach(button => {
//     button.addEventListener('click', function() {
//       const recipeCard = this.closest('.card');
//       window.print();
//     });
//   });
  
//   document.querySelectorAll('.rating-btn').forEach((button, index) => {
//     // الحصول على اسم الوصفة من الـ attribute data-name
//     const recipeName = button.getAttribute('data-name');
    
//     button.addEventListener('click', function() {
//       // استدعاء دالة التقييم مع اسم الوصفة
//       rateRecipe(recipeName);
//     });
//   });
  
//   function rateRecipe(recipeName) {
//     let rating = prompt("Rate the recipe: " + recipeName + "\nEnter a rating between 1 and 5:");
    
//     // التحقق من التقييم إذا كان بين 1 و 5
//     if (rating >= 1 && rating <= 5) {
//       alert("Thank you for rating! You gave " + recipeName + " a rating of " + rating + " stars.");
//     } else {
//       alert("Please enter a valid rating between 1 and 5.");
//     }
//   }
  

// Function to go back to the recipes page
function goBackToRecipes() {
    const recipesContainer = document.getElementById("recipes-container");
    recipesContainer.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  
  
// Print Recipe Functionality
document.querySelectorAll('.print-btn').forEach(button => {
    button.addEventListener('click', function() {
      // Get the recipe content
      const cardBody = this.closest('.card-body');
      const recipeName = cardBody.querySelector('.card-title').textContent;
      const ingredients = cardBody.querySelector('ul').innerHTML;
      const instructions = cardBody.querySelector('ol').innerHTML;
  
      // Create a new window for printing
      const printWindow = window.open('', '', 'height=600,width=800');
      printWindow.document.write('<html><head><title>' + recipeName + '</title></head><body>');
      printWindow.document.write('<h1>' + recipeName + '</h1>');
      printWindow.document.write('<h3>Ingredients:</h3><ul>' + ingredients + '</ul>');
      printWindow.document.write('<h3>Instructions:</h3><ol>' + instructions + '</ol>');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.print();
    });
  });
  
  // Rate Recipe Functionality
  document.querySelectorAll('.rating-btn').forEach(button => {
    button.addEventListener('click', function() {
      // Get the recipe name
      const recipeName = this.getAttribute('data-name');
      const rating = prompt('Please rate ' + recipeName + ' (1-5):');
      
      if (rating >= 1 && rating <= 5) {
        alert(recipeName + ' has been rated ' + rating + ' stars.');
      } else {
        alert('Please enter a valid rating between 1 and 5.');
      }
    });
  });
  