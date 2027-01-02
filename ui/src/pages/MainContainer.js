import React from 'react';
import { Switch, useLocation } from 'react-router-dom';
import { chakra } from 'components';
import SermonContainer from './sermons/SermonContainer';
import SermonDetails from './sermons/SermonDetails';
import LoginContainer from './auth/LoginContainer';
import SignupContainer from './auth/SignupContainer';
import EventsPage from './events/EventsPage';
import VisitUsPage from './discover/PlanAVisit';
import DiscoverPage from './discover/DiscoverPage';
import BBPage from './building-block/BBPage';
import ShinePage from './shine/ShinePage';
import Odf2027Page from './odf/Odf2027Page';
import PrivateRoute from './PrivateRoute';
import ErrorBoundary from 'components/ErrorBoundary';
import Signup from './auth/Signup';
import HomeContainer from './home/HomeContainer';
import Footer from 'components/Footer';
import ConfirmEmailPage from './email/ConfirmEmailPage';
import UserProfileContainer from './userProfile/UserProfileContainer';
import CompleteUserProfileContainer from './userProfile/CompleteUserProfile';
import GivingPage from './giving/GivingPage';
import ClearCache from 'pages/screens/ClearCache';
import RecoverPassword from './auth/RecoverPassword';
import ResetPassword from './auth/ResetPassword';
import PasswordSubmitted from './auth/PasswordSubmitted';
import UserFormContainer from './forms/UserFormContainer';
import ErrorPage from './screens/ErrorPage';
import ScrollToTop from 'utils/ScrollToTop';
import AboutUsContainer from './about/AboutUsContainer';
import OnlineSermonContainer from './sermons/OnlineSermonContainer';
import NoOnlineStreamPage from './sermons/NoOnlineStreamPage';
import AdminHome from './admin/AdminHome';
import AdminUser from './admin/users/AdminUser';
import FormManager from './forms/FormManager';
import BaptismFollowUpContainer from './admin/follow-up/BaptismFollowUpContainer';
import AdminPopUpContainer from './admin/popup/AdminPopUpContainer';
import AdminFormDataViewer from './admin/forms/AdminFormDataViewer';
import AdminLiveSermonContainer from './admin/liveSermon/AdminLiveSermonContainer';
import SaturateContainer from './saturate/SaturateContainer';
import AdminTestimonyContainer from './admin/testimony/AdminTestimonyContainer';
import AdminAnnouncementContainer from './admin/announcements/AdminAnnouncementContainer';
import AdminLeadershipTeamContainer from './admin/leadershipTeam/AdminLeadershipTeamContainer';
import AdminSermonNotesContainer from './admin/sermonNotes/AdminSermonNotesContainer';
import OnlineSermonNotesRedirect from './sermon-notes/OnlineSermonNotesRedirect';
import SermonNotesContainer from './sermon-notes/SermonNotesContainer';
import PrivacyPolicy from './screens/PrivacyPolicy';
import AdminFundraiseContainer from './admin/fundraise/AdminFundraiseContainer';
import ConnectMinistry from './discover/ConnectMinistry';
import LifeGroupPage from './discover/LifeGroupPage';
import StructuredData from './seo/StructuredData';
import { generateChurchSchema } from './seo/SchemaGenerator';
import DynamicSEO from './seo/DynamicSEO';

const MainContainer = () => {
  const location = useLocation();
  const churchSchema = generateChurchSchema(location.pathname);
  const isAdminPath = location.pathname.includes('/admin');
  return (
    <chakra.main
      maxH="100%"
      flexGrow={1}
      bg="#F6FAFF"
      overflowY="auto"
      id="main-container"
      overflowX="hidden"
      // Added to allow the navbar to overlay the container with minimal offset
      mt={isAdminPath ? { base: 0, md: '7vh' } : '7vh'}
      mb={['6vh', '6vh', 0, 0]}
    >
      <DynamicSEO />
      <StructuredData schema={churchSchema} />
      <ScrollToTop />
      {/* key resets the boundary on navigation so one crashed page doesn't wedge the app */}
      <ErrorBoundary key={location.pathname}>
        <Switch>
          <PrivateRoute
            exact
            path="/privacy-policy"
            permissions={['public']}
            component={PrivacyPolicy}
          />
          <PrivateRoute
            exact
            path="/"
            permissions={['public']}
            component={HomeContainer}
          />
          <PrivateRoute
            exact
            path="/login"
            permissions={['noUser']}
            component={LoginContainer}
          />
          <PrivateRoute
            exact
            path="/signup"
            permissions={['noUser']}
            component={SignupContainer}
          />
          <PrivateRoute
            exact
            path="/password/recover"
            permissions={['public']}
            component={RecoverPassword}
          />
          <PrivateRoute
            exact
            path="/password/new"
            permissions={['public']}
            component={ResetPassword}
          />
          <PrivateRoute
            exact
            path="/password/submitted"
            permissions={['public']}
            component={PasswordSubmitted}
          />
          <PrivateRoute
            exact
            path="/signup/form"
            permissions={['noUser']}
            component={Signup}
          />
          <PrivateRoute
            exact
            path={['/online']}
            permissions={['public']}
            component={OnlineSermonContainer}
          />
          <PrivateRoute
            exact
            path="/online/no-stream"
            permissions={['public']}
            component={NoOnlineStreamPage}
          />
          <PrivateRoute
            exact
            path={['/sermons']}
            permissions={['public']}
            component={SermonContainer}
          />
          <PrivateRoute
            exact
            path="/sermons/:id"
            permissions={['public']}
            component={SermonDetails}
          />
          <PrivateRoute
            exact
            path="/sn-online"
            permissions={['public']}
            component={OnlineSermonNotesRedirect}
          />
          <PrivateRoute
            exact
            path="/sermons/notes/online"
            permissions={['public']}
            component={OnlineSermonNotesRedirect}
          />
          <PrivateRoute
            exact
            path="/sermons/notes/:id"
            permissions={['public']}
            component={SermonNotesContainer}
          />
          <PrivateRoute
            exact
            path="/forms/:id"
            permissions={['public']}
            component={UserFormContainer}
          />
          <PrivateRoute
            exact
            path="/events/"
            permissions={['public']}
            component={EventsPage}
          />

          <PrivateRoute
            exact
            path="/discover"
            permissions={['public']}
            component={DiscoverPage}
          />
          <PrivateRoute
            exact
            path="/discover/visit-us-page"
            permissions={['public']}
            component={VisitUsPage}
          />
          <PrivateRoute
            exact
            path="/discover/life-group"
            permissions={['public']}
            component={LifeGroupPage}
          />
          <PrivateRoute
            exact
            path="/discover/connect-ministries"
            permissions={['public']}
            component={ConnectMinistry}
          />
          <PrivateRoute
            exact
            path="/building-blocks"
            permissions={['public']}
            component={BBPage}
          />
          <PrivateRoute
            exact
            path="/shine-ministry"
            permissions={['public']}
            component={ShinePage}
          />
          <PrivateRoute
            exact
            path="/odf-2027"
            permissions={['public']}
            component={Odf2027Page}
          />
          <PrivateRoute
            exact
            path="/give"
            permissions={['public']}
            component={GivingPage}
          />
          <PrivateRoute
            exact
            path="/about-us"
            permissions={['public']}
            component={AboutUsContainer}
          />
          <PrivateRoute
            exact
            path="/email/confirm/:token"
            permissions={['public']}
            component={ConfirmEmailPage}
          />
          <PrivateRoute
            exact
            path="/complete-profile"
            permissions={[
              'unsigned',
              'signed',
              'alumni',
              't3ch',
              'admin',
              'stewardship',
              'tc',
              'ministry',
            ]}
            component={CompleteUserProfileContainer}
          />
          <PrivateRoute
            exact
            path="/profile/:tab?"
            permissions={[
              'unsigned',
              'signed',
              'alumni',
              't3ch',
              'admin',
              'stewardship',
              'tc',
              'ministry',
            ]}
            component={UserProfileContainer}
          />
          <PrivateRoute
            exact
            path="/saturate"
            permissions={['public']}
            component={SaturateContainer}
          />
          {/* Admin items */}
          <PrivateRoute
            exact
            path="/clear-cache/"
            permissions={['t3ch', 'admin', 'stewardship']}
            component={ClearCache}
          />
          <PrivateRoute
            exact
            path="/admin"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminHome}
          />
          <PrivateRoute
            exact
            path="/admin/home"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminHome}
          />
          <PrivateRoute
            exact
            path="/admin/forms"
            permissions={['tc', 't3ch', 'admin', 'stewardship']}
            component={FormManager}
          />
          <PrivateRoute
            exact
            path="/admin/announcements"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminAnnouncementContainer}
          />
          <PrivateRoute
            exact
            path="/admin/formViewer"
            permissions={['tc', 'admin', 'stewardship']}
            component={AdminFormDataViewer}
          />
          <PrivateRoute
            exact
            path="/admin/liveSermon"
            permissions={['t3ch', 'admin', 'stewardship']}
            component={AdminLiveSermonContainer}
          />
          <PrivateRoute
            exact
            path="/admin/testimony"
            permissions={['t3ch', 'admin', 'stewardship']}
            component={AdminTestimonyContainer}
          />
          <PrivateRoute
            exact
            path="/admin/popup"
            permissions={['t3ch', 'admin', 'stewardship']}
            component={AdminPopUpContainer}
          />
          <PrivateRoute
            exact
            path="/admin/leadership-team"
            permissions={['admin', 'stewardship']}
            component={AdminLeadershipTeamContainer}
          />
          <PrivateRoute
            exact
            path="/admin/users"
            permissions={['admin', 'stewardship']}
            component={AdminUser}
          />
          <PrivateRoute
            exact
            path="/admin/followUp"
            permissions={['admin', 'stewardship']}
            component={BaptismFollowUpContainer}
          />
          <PrivateRoute
            exact
            path="/admin/sermonNotes"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminSermonNotesContainer}
          />
          <PrivateRoute
            exact
            path="/admin/sermonNotes/edit"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminSermonNotesContainer}
          />
          <PrivateRoute
            exact
            path="/admin/sermonNotes/edit/:id"
            permissions={['ministry', 'tc', 't3ch', 'admin', 'stewardship']}
            component={AdminSermonNotesContainer}
          />
          <PrivateRoute
            exact
            path="/admin/fundraise"
            permissions={['admin', 'stewardship']}
            component={AdminFundraiseContainer}
          />
          <PrivateRoute
            path="*"
            permissions={['public']}
            component={ErrorPage}
          />
        </Switch>
      </ErrorBoundary>
      <Footer />
    </chakra.main>
  );
};

export default MainContainer;
