export function LoadingState({ label }: { label: string }) {
  return <p className="loading-state" role="status"><span aria-hidden="true" />{label}</p>;
}
