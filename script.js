const printBtn = document.getElementById('print-pdf');
if (printBtn) {
  printBtn.addEventListener('click', () => {
    window.print();
  });
}
