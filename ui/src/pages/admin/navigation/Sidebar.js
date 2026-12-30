import {
  Box,
  Flex,
  Icon,
  IconButton,
  Link,
  Text,
  useDisclosure,
  useMediaQuery,
  usePrefersReducedMotion,
} from 'components';
import { FiChevronLeft, FiChevronRight, FiMenu, FiX } from 'react-icons/fi';
import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  ADMIN_FONT,
  adminNavGroups,
  adminShellColors,
  isAdminNavItemActive,
} from './adminNav';

const WIDE_ADMIN_QUERY = '(min-width: 1280px)';
const SIDEBAR_WIDTH = '248px';
const RAIL_WIDTH = '72px';
const SIDEBAR_EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

let adminSidebarCollapsed = false;

const NavGroups = (props) => {
  const { isCollapsed, onNavigate, pathname } = props;

  return adminNavGroups.map((group) => {
    const items = Array.isArray(group.items) ? group.items : [];
    return (
      <Box key={group.label} mt={group.label === 'Start' ? 0 : '18px'}>
        {!isCollapsed && (
          <Text
            mx="10px"
            mb="6px"
            fontFamily={ADMIN_FONT}
            fontSize="12px"
            fontWeight="600"
            color={adminShellColors.muted}
          >
            {group.label}
          </Text>
        )}
        {items.map((item) => {
          const isActive = isAdminNavItemActive(pathname, item.path);
          return (
            <Link
              key={item.path}
              as={RouterLink}
              to={item.path}
              aria-label={item.name}
              aria-current={isActive ? 'page' : undefined}
              title={item.name}
              display="flex"
              alignItems="center"
              justifyContent={isCollapsed ? 'center' : 'flex-start'}
              gap="10px"
              w="100%"
              px={isCollapsed ? 0 : '10px'}
              py="8px"
              borderRadius="8px"
              fontFamily={ADMIN_FONT}
              fontWeight={isActive ? '600' : '500'}
              fontSize="15px"
              color={isActive ? adminShellColors.blue : adminShellColors.ink}
              bg={isActive ? adminShellColors.blueSoft : 'transparent'}
              textDecoration="none"
              _hover={{
                textDecoration: 'none',
                bg: isActive
                  ? adminShellColors.blueSoft
                  : adminShellColors.wash,
                color: isActive ? adminShellColors.blue : adminShellColors.ink,
              }}
              onClick={onNavigate}
            >
              {item.icon && (
                <Icon as={item.icon} boxSize="18px" flex="none" aria-hidden />
              )}
              {!isCollapsed && <Text as="span">{item.name}</Text>}
            </Link>
          );
        })}
      </Box>
    );
  });
};

const SidebarPanel = (props) => {
  const { isCollapsed, showCollapse, onToggleCollapse, onNavigate, user } =
    props;
  const { pathname } = useLocation();
  const signedInName =
    typeof user?.fullName === 'string' ? user.fullName.trim() : '';

  return (
    <Flex
      direction="column"
      flex="1"
      minH="0"
      minW="0"
      overflowY="auto"
      px="6px"
      py="4px"
    >
      <Flex
        align="center"
        gap="8px"
        px={isCollapsed ? 0 : '10px'}
        pb="18px"
        justify={isCollapsed ? 'center' : 'flex-start'}
      >
        {!isCollapsed && (
          <>
            <Text
              fontFamily={ADMIN_FONT}
              fontSize="18px"
              fontWeight="700"
              letterSpacing="-0.03em"
              color={adminShellColors.ink}
            >
              HMCC
            </Text>
            <Text
              fontFamily={ADMIN_FONT}
              fontSize="14px"
              fontWeight="600"
              color={adminShellColors.muted}
            >
              Admin
            </Text>
          </>
        )}
        {showCollapse && (
          <IconButton
            aria-label={isCollapsed ? 'Show sidebar' : 'Hide sidebar'}
            aria-expanded={!isCollapsed}
            aria-controls="admin-sidebar"
            icon={
              <Icon
                as={isCollapsed ? FiChevronRight : FiChevronLeft}
                boxSize="18px"
              />
            }
            onClick={onToggleCollapse}
            variant="ghost"
            ml={isCollapsed ? 0 : 'auto'}
            minW="32px"
            w="32px"
            h="32px"
            borderRadius="8px"
            color={adminShellColors.muted}
            _hover={{ bg: adminShellColors.wash, color: adminShellColors.ink }}
          />
        )}
      </Flex>
      <Box as="nav" aria-label="Admin" id="admin-sidebar">
        <NavGroups
          isCollapsed={isCollapsed}
          onNavigate={onNavigate}
          pathname={pathname}
        />
      </Box>
      {!isCollapsed && signedInName && (
        <Text
          mt="auto"
          px="10px"
          pt="16px"
          pb="4px"
          minW="0"
          w="100%"
          fontFamily={ADMIN_FONT}
          fontSize="13px"
          fontWeight="600"
          color={adminShellColors.ink}
          noOfLines={1}
          title={`Signed in as ${signedInName}`}
        >
          Signed in as {signedInName}
        </Text>
      )}
    </Flex>
  );
};

const SidebarWithHeader = (props) => {
  const { children, user } = props;
  const [isWide] = useMediaQuery(WIDE_ADMIN_QUERY);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isCollapsed, setIsCollapsed] = useState(adminSidebarCollapsed);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isWide && isOpen) onClose();
  }, [isWide, isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCloseMenu = () => {
    onClose();
    menuButtonRef.current?.focus();
  };

  const handleToggleCollapse = () => {
    setIsCollapsed((collapsed) => {
      adminSidebarCollapsed = !collapsed;
      return !collapsed;
    });
  };

  const sidebarTransition = prefersReducedMotion
    ? 'none'
    : `width 180ms ${SIDEBAR_EASE}`;

  return (
    <Flex
      className="admin-shell"
      position="relative"
      direction={isWide ? 'row' : 'column'}
      align="stretch"
      bg={adminShellColors.page}
      minH="100%"
      p={isWide ? '12px' : 0}
      gap={isWide ? '12px' : 0}
      fontFamily={ADMIN_FONT}
      color={adminShellColors.ink}
    >
      {isWide ? (
        <Flex
          direction="column"
          flex="none"
          w={isCollapsed ? RAIL_WIDTH : SIDEBAR_WIDTH}
          h="calc(100vh - 7vh - 24px)"
          position="sticky"
          top="0"
          bg={adminShellColors.paper}
          border="1px solid"
          borderColor={adminShellColors.line}
          borderRadius="16px"
          boxShadow={adminShellColors.shadow}
          transition={sidebarTransition}
          overflow="visible"
        >
          <Box
            display="flex"
            flexDirection="column"
            flex="1"
            minH="0"
            h="100%"
            px={isCollapsed ? '10px' : '14px'}
            pt="22px"
            pb="16px"
          >
            <SidebarPanel
              isCollapsed={isCollapsed}
              showCollapse
              onToggleCollapse={handleToggleCollapse}
              user={user}
            />
          </Box>
        </Flex>
      ) : (
        <>
          <Flex align="center" gap="12px" px="4" pt="3">
            <IconButton
              ref={menuButtonRef}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="admin-sidebar"
              icon={<Icon as={isOpen ? FiX : FiMenu} boxSize="18px" />}
              onClick={isOpen ? handleCloseMenu : onOpen}
              variant="outline"
              borderColor={adminShellColors.line}
              bg={adminShellColors.paper}
              color={adminShellColors.ink}
              borderRadius="8px"
              w="40px"
              h="40px"
              minW="40px"
              _hover={{ bg: adminShellColors.wash }}
            />
            <Flex align="center" gap="8px">
              <Text
                fontFamily={ADMIN_FONT}
                fontSize="18px"
                fontWeight="700"
                letterSpacing="-0.03em"
                color={adminShellColors.ink}
              >
                HMCC
              </Text>
              <Text
                fontFamily={ADMIN_FONT}
                fontSize="14px"
                fontWeight="600"
                color={adminShellColors.muted}
              >
                Admin
              </Text>
            </Flex>
          </Flex>
          <Box
            className="admin-shell"
            display={isOpen ? 'block' : 'none'}
            position="fixed"
            top="0"
            right="0"
            bottom="0"
            left="0"
            zIndex="20"
          >
            <Box
              position="absolute"
              top="0"
              right="0"
              bottom="0"
              left="0"
              bg={adminShellColors.overlay}
              onClick={handleCloseMenu}
            />
            <Flex
              role="dialog"
              aria-modal="true"
              aria-label="Admin navigation"
              direction="column"
              position="absolute"
              top="0"
              left="0"
              h="100%"
              w={SIDEBAR_WIDTH}
              maxW={SIDEBAR_WIDTH}
              bg={adminShellColors.paper}
            >
              <IconButton
                ref={closeButtonRef}
                aria-label="Close"
                icon={<Icon as={FiX} boxSize="18px" />}
                onClick={handleCloseMenu}
                variant="ghost"
                position="absolute"
                top="8px"
                right="8px"
                minW="32px"
                w="32px"
                h="32px"
                borderRadius="8px"
                color={adminShellColors.muted}
                _hover={{
                  bg: adminShellColors.wash,
                  color: adminShellColors.ink,
                }}
              />
              <Box
                display="flex"
                flexDirection="column"
                h="100%"
                minH="0"
                px="14px"
                pt="48px"
                pb="16px"
              >
                <SidebarPanel
                  isCollapsed={false}
                  showCollapse={false}
                  onNavigate={handleCloseMenu}
                  user={user}
                />
              </Box>
            </Flex>
          </Box>
        </>
      )}
      <Box
        id="admin-main"
        tabIndex={-1}
        flex="1"
        minW="0"
        p="4"
        _focus={{ outline: 'none' }}
      >
        {children}
      </Box>
    </Flex>
  );
};

export default SidebarWithHeader;
