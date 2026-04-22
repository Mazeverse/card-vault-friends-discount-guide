const link = 'https://courtyard.io/invite/ZK96ZW';
const toast = document.getElementById('copyToast');

async function copyInvite() {
  try {
    await navigator.clipboard.writeText(link);
    toast.textContent = 'Copied: ' + link;
  } catch (e) {
    toast.textContent = 'Copy failed. Please copy it manually.';
  }
}

document.getElementById('copyBtn').addEventListener('click', copyInvite);
document.getElementById('copyBtn2').addEventListener('click', copyInvite);
