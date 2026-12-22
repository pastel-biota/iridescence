export type Photo = {
  id: string;
  images: Record<string, ImageMeta>;
  representativeColor: string;
  /** `null` when the original image doesn't tell when it was shot */
  shotTime: Date | null;
  properties: PhotoProperties | undefined;
  tags: string[];
};

export type ImageMeta = {
  ext: string;
  mime: string;
  width: number;
  height: number;
  imageUrl: string;
};

export type LatLngTuple = [latitude: number, latitude: number];

export function latLngInComma([lat, lng]: LatLngTuple): string {
  return `${lat.toString()},${lng.toString()}`;
}

export type PhotoProperties = {
  version: 1;
  machine: string | null;
  lens: string | null;
  fNumber: number | null;
  focal: number | null;
  gpsLatLng: LatLngTuple | null;
  iso: number | null;
  shutterSpeed: number | null;
  shutterSpeedControlled: boolean | null;
};

export function getImageBySize(
  imagesMap: Record<string, ImageMeta>,
  desirableSize: number,
): ImageMeta | null {
  const images = Object.entries(imagesMap);
  if (images.length === 0) {
    return null;
  }

  const imageSize = images
    .map(([key, image]) => [key, Math.min(image.width, image.height)] as const)
    .map(([key, size]) => [key, Math.abs(size - desirableSize)] as const)
    .sort(([_, leftSize], [__, rightSize]) => leftSize - rightSize);

  const desirable = imageSize.at(0)?.at(0);
  if (desirable === undefined) {
    throw new Error(
      "Expected to have at least one image (the sorting did not yield anything)",
    );
  }

  const desirableImage = imagesMap[desirable];
  if (desirableImage === undefined) {
    throw new Error(
      "Expected to have at least one image (the desirable reference is not available)",
    );
  }

  return desirableImage;
}

export type ImageRenderOption = {
  image: string;
  fallbackColor: string;
};

export function getImageRenderOptionBySize(
  photo: Photo,
  preferredSize: number,
): ImageRenderOption | null {
  const selectedImage = getImageBySize(photo.images, preferredSize);
  if (selectedImage == null) {
    return selectedImage;
  }

  return getImageRenderOption(photo, selectedImage);
}

export function getImageRenderOption(
  photo: Photo,
  imageMeta: ImageMeta,
): ImageRenderOption {
  return {
    image: imageMeta.imageUrl,
    fallbackColor: photo.representativeColor,
  };
}

export const knownRawExtensions = ["raf", "cr3", "cr2", "crw", "dng"];
