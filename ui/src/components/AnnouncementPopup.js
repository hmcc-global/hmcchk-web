import {
  Box,
  Button,
  Flex,
  Image,
  Link,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  VStack,
} from './chakra';
import ReactMarkdown from 'react-markdown';
import ChakraUIRenderer from 'chakra-ui-markdown-renderer';

// Large, bold action labels meet contrast requirements with the site's blue.
const ACTION_BLUE = '#4A6EEB';
const ACTION_PRESSED_BLUE = '#3864EB';

const AnnouncementPopup = ({
  isOpen,
  onClose,
  title,
  image,
  description,
  buttonTexts,
  buttonLinks,
  trackingId,
}) => {
  const hasButtons = Array.isArray(buttonTexts) && buttonTexts.length > 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered scrollBehavior="inside">
      <ModalOverlay />
      <ModalContent
        aria-label={title ? undefined : 'Announcement'}
        w="fit-content"
        minW="min(20rem, calc(100% - 2rem))"
        maxW="min(48rem, calc(100% - 2rem))"
        maxH="calc(100% - 2rem)"
        my="4"
        borderRadius="2xl"
      >
        <Flex align="flex-start" gap="3" px={{ base: 4, md: 6 }} py="3">
          {title && (
            <ModalHeader
              as="h2"
              flex="1"
              px="0"
              py="2"
              fontFamily="Manrope, sans-serif"
              fontWeight="bold"
              fontSize={{ base: 'xl', md: '2xl' }}
              lineHeight="short"
              overflowWrap="anywhere"
            >
              {title}
            </ModalHeader>
          )}
          <ModalCloseButton
            position="static"
            ml="auto"
            boxSize="2.75rem"
            flexShrink="0"
          />
        </Flex>
        {(image || description || hasButtons) && (
          <ModalBody px={{ base: 4, md: 6 }} pt="0" pb={{ base: 4, md: 6 }}>
            <VStack spacing="4" align="stretch">
              {image && (
                <Image
                  src={image}
                  alt={
                    title
                      ? `${title} announcement artwork`
                      : 'Announcement artwork'
                  }
                  display="block"
                  alignSelf="center"
                  maxW="100%"
                  maxH="60vh"
                  sx={{ '@supports (height: 1dvh)': { maxHeight: '60dvh' } }}
                />
              )}
              {description && (
                <Box color="gray.700" overflowWrap="anywhere">
                  <ReactMarkdown components={ChakraUIRenderer()} skipHtml>
                    {description}
                  </ReactMarkdown>
                </Box>
              )}
              {hasButtons && (
                <Flex gap="2" wrap="wrap">
                  {buttonTexts.map((buttonText, index) => (
                    <Button
                      key={index}
                      as={Link}
                      href={buttonLinks?.[index] || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      id={
                        trackingId && index > 0
                          ? `${trackingId}-${index + 1}`
                          : trackingId
                      }
                      variant="outline"
                      borderColor={ACTION_BLUE}
                      color={ACTION_BLUE}
                      borderRadius="full"
                      fontFamily="Manrope, sans-serif"
                      fontSize="1.1875rem"
                      fontWeight="bold"
                      minH="2.75rem"
                      h="auto"
                      maxW="100%"
                      py="2"
                      whiteSpace="normal"
                      overflowWrap="anywhere"
                      _hover={{
                        bgColor: ACTION_BLUE,
                        color: 'white',
                        textDecoration: 'none',
                      }}
                      _active={{ bgColor: ACTION_PRESSED_BLUE, color: 'white' }}
                    >
                      {buttonText}
                    </Button>
                  ))}
                </Flex>
              )}
            </VStack>
          </ModalBody>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AnnouncementPopup;
