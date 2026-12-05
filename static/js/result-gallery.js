const gallery = document.querySelector('.result-gallery');
const tabList = gallery.querySelector('.result-tabs');
const panels = Array.from(gallery.querySelectorAll('.result-panel'));

// Without JavaScript all result sections remain visible.
const tabs = panels.map(panel => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = panel.id + '-tab';
  tab.textContent = panel.dataset.tab;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tabList.append(tab);
  return tab;
});

function selectResult(selected) {
  tabs.forEach((tab, index) => {
    const active = index === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectResult(index));
  tab.addEventListener('keydown', event => {
    const next = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectResult(next);
    tabs[next].focus();
  });
});

tabList.setAttribute('role', 'tablist');
selectResult(0);
tabList.hidden = false;
