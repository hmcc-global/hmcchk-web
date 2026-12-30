import { BrowserRouter, useLocation } from 'react-router-dom';
import MainContainer from './pages/MainContainer';
import { store, persistor } from './store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import NavBar from 'components/NavigationBar/NavBar';
import { Box, Flex } from 'components';
import MobileNavBar from 'components/NavigationBar/MobileNavBar';

const SkipToContent = () => {
  const location = useLocation();
  const isAdmin = location.pathname.includes('/admin');

  if (!isAdmin) return null;

  return (
    <Box
      as="a"
      className="admin-shell"
      href="#admin-main"
      position="fixed"
      left="16px"
      top="-40px"
      zIndex="10"
      bg="white"
      color="#4A6EEB"
      px="12px"
      py="8px"
      borderRadius="8px"
      fontFamily="Manrope, sans-serif"
      fontWeight="600"
      _focus={{ top: '12px' }}
    >
      Skip to content
    </Box>
  );
};

const App = () => {
  return (
    <Flex
      flexGrow={1}
      display="flex"
      h="100%"
      overflow="auto"
      direction="column"
    >
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <BrowserRouter>
            <>
              <SkipToContent />
              <NavBar />
              <MainContainer />
              <MobileNavBar />
            </>
          </BrowserRouter>
        </PersistGate>
      </Provider>
    </Flex>
  );
};

export default App;
