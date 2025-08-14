// Open browser console and run this script to test the form
const fillForm = () => {
  // Fill required fields
  document.querySelector('input[placeholder="Enter your business name..."]').value = 'Test Business';
  document.querySelector('input[placeholder="e.g., Restaurant, E-commerce, Consulting"]').value = 'E-commerce';
  document.querySelector('input[placeholder="business@example.com"]').value = 'test@example.com';
  document.querySelector('textarea[placeholder="What makes your business unique..."]').value = 'Test USP';
  document.querySelector('textarea[placeholder="Why should customers choose you..."]').value = 'Test why buy';
  document.querySelector('textarea[placeholder="How can customers purchase..."]').value = 'Test how to buy';
  document.querySelector('textarea[placeholder="Describe your products or services in detail..."]').value = 'Test product details';
  
  // Trigger change events
  document.querySelectorAll('input, textarea').forEach(el => {
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  
  console.log('Form filled with test data');
};

const clickButton = () => {
  const button = document.querySelector('button:contains("Generate Chatbot Template")');
  if (button) {
    button.click();
    console.log('Button clicked');
  } else {
    console.log('Button not found');
  }
};

console.log('Test functions loaded. Run fillForm() then clickButton()');
