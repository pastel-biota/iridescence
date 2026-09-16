import { type FC, useCallback } from "react";
import { css } from "styled-system/css";

import { SelectedPhotos } from "~/entities/photo/components/SelectedPhotos/SelectedPhotos";
import type { Photo } from "~/entities/photo/model";

import { PhotoGrid } from "./PhotoGrid";
import { useSelectedPhotos } from "./state";

type Props = {
  photos: Photo[];
  totalCount: number;
  onMoreRequested: () => void;
};

export const PhotoShowCase: FC<Props> = ({
  photos,
  totalCount,
  onMoreRequested,
}) => {
  const { photos: selectedPhotos, togglePhoto } = useSelectedPhotos();

  const handlePhotoShiftClick = useCallback(
    (photo: Photo) => {
      togglePhoto(photo.id);
    },
    [togglePhoto],
  );

  return (
    <>
      <PhotoGrid
        photos={photos}
        totalCount={totalCount}
        onMoreRequested={onMoreRequested}
        onShiftClick={handlePhotoShiftClick}
        selected={selectedPhotos}
      />
      <SelectedPhotos selected={selectedPhotos} style={selectedNotice} />
    </>
  );
};

const selectedNotice = css.raw({
  position: "fixed",
  left: 0,
  right: 0,
  bottom: 0,
});
