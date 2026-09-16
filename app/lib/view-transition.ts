import {
  useLocation,
  useResolvedPath,
  useViewTransitionState,
} from "react-router";

export function useViewTransitionFlags(to: string) {
  const { pathname: targetPage } = useResolvedPath(to);
  const { pathname: current } = useLocation();

  const transitioning = useViewTransitionState(targetPage);
  if (!transitioning) {
    return { onPage: false, offPage: false };
  }

  const entering = targetPage === current;

  return {
    onPage: entering,
    offPage: !entering,
  };
}
