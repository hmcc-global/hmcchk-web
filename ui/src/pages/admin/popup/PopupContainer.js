import AnnouncementPopup from 'components/AnnouncementPopup';

const PopupContainer = ({ popupData, isPreviewing, setIsPreviewing }) => {
  const { title, imageLink, description, buttonTexts, buttonLinks } = popupData;

  return (
    <AnnouncementPopup
      isOpen={isPreviewing}
      onClose={() => setIsPreviewing(false)}
      title={title}
      image={imageLink}
      description={description}
      buttonTexts={buttonTexts}
      buttonLinks={buttonLinks}
    />
  );
};

export default PopupContainer;
