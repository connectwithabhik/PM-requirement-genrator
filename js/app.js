(function () {
  const promptEl = document.getElementById('prompt');
  const workflowEl = document.getElementById('workflow');
  const generateBtn = document.getElementById('generate');
  const statusEl = document.getElementById('status');
  const outputEl = document.getElementById('output');
  const copyBtn = document.getElementById('copy');

  const apiBase = '';

  function setStatus(text, type) {
    statusEl.textContent = text;
    statusEl.className = 'status' + (type ? ' ' + type : '');
  }

  function renderMarkdownLike(text) {
    if (!text || !text.trim()) return '';
    const div = document.createElement('div');
    div.innerHTML = text
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
    return div.innerHTML;
  }

  function setOutput(html, rawText) {
    outputEl.classList.add('has-content');
    outputEl.innerHTML = html || '<p class="output-placeholder">No content generated.</p>';
    outputEl.dataset.rawText = rawText || '';
  }

  generateBtn.addEventListener('click', async function () {
    const prompt = promptEl.value.trim();
    if (!prompt) {
      setStatus('Please describe what you need.', 'error');
      return;
    }

    generateBtn.disabled = true;
    setStatus('Generating…', 'loading');
    setOutput('', '');
    outputEl.innerHTML = '<p class="output-placeholder">Generating…</p>';
    outputEl.classList.remove('has-content');

    try {
      const res = await fetch(apiBase + '/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt,
          workflowType: workflowEl.value,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus(data.error || 'Something went wrong.', 'error');
        setOutput('', '');
        outputEl.innerHTML = '<p class="output-placeholder">' + (data.error || 'Error') + '</p>';
        return;
      }

      const raw = data.output || '';
      setOutput(renderMarkdownLike(raw), raw);
      setStatus('Done. You can copy or edit the output below.');
    } catch (err) {
      setStatus('Network error. Is the server running?', 'error');
      setOutput('', '');
      outputEl.innerHTML = '<p class="output-placeholder">Could not reach the server.</p>';
    } finally {
      generateBtn.disabled = false;
    }
  });

  copyBtn.addEventListener('click', function () {
    const raw = outputEl.dataset.rawText || outputEl.textContent || '';
    if (!raw.trim()) return;
    navigator.clipboard.writeText(raw).then(
      function () {
        setStatus('Copied to clipboard.', 'copied');
        setTimeout(function () {
          setStatus('');
        }, 2000);
      },
      function () {
        setStatus('Copy failed.', 'error');
      }
    );
  });
})();
