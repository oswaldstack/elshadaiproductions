// Keep ordinary navigation for crawlers, new tabs and visitors without scripts.
export default function MediaLink({ onOpen, ...props }) {
  return <a {...props} aria-haspopup="dialog" onClick={event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onOpen();
  }}/>;
}
