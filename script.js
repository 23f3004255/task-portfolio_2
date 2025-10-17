// Add your JavaScript code here
      // For example, navigation menu active class on click
      document.querySelectorAll('nav ul li').forEach(function(item) {
        item.addEventListener('click', function() {
          document.querySelectorAll('nav ul li').forEach(function(item) {
            item.classList.remove('active');
          });
          this.classList.add('active');
        });
      });