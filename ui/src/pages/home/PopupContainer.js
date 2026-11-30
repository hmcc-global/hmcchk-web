import { useState } from 'react';
import AnnouncementPopup from 'components/AnnouncementPopup';
import TrackingUtil from 'utils/TrackingUtil';

const PopupContainer = ({ props: popupData }) => {
  const [isOpen, setIsOpen] = useState(true);
  const { title, image, description, buttonText, buttonLink } = popupData;

  return (
    <AnnouncementPopup
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      title={title}
      image={image}
      description={description}
      buttonTexts={buttonText}
      buttonLinks={buttonLink}
      trackingId={
        title
          ? `popup-check-${TrackingUtil.generateIdFromTitle(title)}`
          : undefined
      }
    />
  );
};

export default PopupContainer;
