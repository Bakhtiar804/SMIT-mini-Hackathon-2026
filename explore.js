// document.addEventListener('DOMContentLoaded', () => {
//     const detailButtons = document.querySelectorAll('.btn-details');

//     detailButtons.forEach(button => {
//         button.addEventListener('click', (e) => {
//             // Get the title of the card clicked
//             const cardTitle = e.target.closest('.card').querySelector('h3').innerText;
            
//             // Simple visual feedback
//             alert(`Opening details for: \n"${cardTitle}"`);
            
//             // In a real app, you would redirect to a details page:
//             // window.location.href = `/request-details?id=123`;
//         });
//     });
// });