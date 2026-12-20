const share = document.querySelector('#share');
const notice = document.querySelector('#notice');
const fallback = document.querySelector('dialog');
const link = document.querySelector('[rel="canonical"]').href;
let timer;
share.hidden = false;
share.addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({title: 'Pomela Straight', url: link});
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(link);
    clearTimeout(timer);
    notice.textContent = 'Link copied';
    timer = setTimeout(() => {notice.textContent = '';}, 2600);
  } catch {
    const input = fallback.querySelector('input');
    input.value = link;
    fallback.showModal();
    input.select();
  }
});
