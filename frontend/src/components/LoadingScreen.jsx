/**
 * LoadingScreen — Full-screen animated loading overlay
 * Shows a pulsing brand name + spinner, fades out when done.
 */
function LoadingScreen({ visible }) {
  return (
    <div className={`loading-screen ${!visible ? 'hidden' : ''}`}>
      <div className="loading-logo">LinguaFlow</div>
      <div className="loading-spinner" />
      <p className="loading-text">Preparing your translator…</p>
    </div>
  )
}

export default LoadingScreen
