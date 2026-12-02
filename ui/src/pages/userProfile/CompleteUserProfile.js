import {
  Center,
  Container,
  Box,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Stack,
  Input,
  FormControl,
  FormLabel,
  FormHelperText,
  FormErrorMessage,
  Select,
  Button,
  Switch,
  Flex,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  useToast,
} from 'components';
import { CheckCircleIcon } from 'components/icons';
import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  countryList,
  districtList,
  ministryTeamList,
  regionList,
} from 'utils/lists';
import {
  splitFullName,
  updateUserDataRequest,
  userDataCleanup,
} from 'utils/userInformationHelpers';
import { customAxios as axios } from 'utils/customAxios';

const CompleteUserProfileContainer = (props) => {
  const { user, history, staticData } = props;
  const { lifegroupList, lifestageList, campusList } = staticData;

  const formLabelColor = '#2C5282';
  const formValidation = { required: true };
  const [tabIndex, setTabIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const toast = useToast();

  const onModalClose = (e) => {
    setModalOpen(false);
  };

  const submitPartA = (data, e) => {
    for (let key in data) {
      reviewSetValue(key, data[key]);
    }
    setTabIndex(1);
  };

  const submitPartB = (data) => {
    for (let key in data) {
      reviewSetValue(key, data[key]);
    }
    setTabIndex(2);
  };

  const submitValidatedData = async (data) => {
    const reqErr = Error('there was a request failure');
    try {
      const {
        isBaptised,
        isMember,
        baptismDate,
        baptismPlace,
        membershipRecognitionDate,
        membershipRecommitmentDate,
      } = data;

      userDataCleanup(data);

      // set user id
      data.id = user.id;

      if (isBaptised) {
        const { status: baptismRes } = await axios.post('/api/baptism/create', {
          userId: user.id,
          officialName: data.fullName,
          baptismDate,
          baptismPlace,
        });

        if (baptismRes !== 200) throw reqErr;
      }
      if (isMember) {
        const { status: membershipRes } = await axios.post(
          '/api/membership/create',
          {
            userId: user.id,
            officialName: data.fullName,
            recognitionDate: membershipRecognitionDate,
            recommitmentDate: membershipRecommitmentDate,
          }
        );

        if (membershipRes !== 200) throw reqErr;
      }

      data.hasFilledProfileForm = true;
      const { status } = await updateUserDataRequest(data);
      if (status !== 200) throw reqErr;

      setModalOpen(true);
    } catch (err) {
      console.log(err);
      toast({
        description:
          'Something went wrong, please try again and check if the information has been properly filled. If the error persists, please contact hk@hmccglobal.org.',
        status: 'error',
        duration: 8000,
        isClosable: true,
      });
    }
  };

  // For part A
  const {
    register: registerA,
    handleSubmit: handleSubmitA,
    setValue: setValueA,
    formState: formStateA,
  } = useForm();
  const { errors: errorsA } = formStateA;

  // For part B
  const {
    register: registerB,
    control: controlB,
    handleSubmit: handleSubmitB,
    formState: formStateB,
    watch: watchB,
  } = useForm();
  const { errors: errorsB } = formStateB;

  // For review
  const {
    register: reviewRegister,
    control: reviewControl,
    handleSubmit: reviewHandleSubmit,
    setValue: reviewSetValue,
    formState: { isSubmitting: isReviewSubmitting },
  } = useForm();

  let isMember = watchB('isMember');
  let isBaptised = watchB('isBaptised');

  useEffect(() => {
    if (user.id) {
      let { firstName, lastName } = splitFullName(user.fullName);
      setValueA('firstName', firstName);
      setValueA('lastName', lastName);
      setValueA('countryOfOrigin', user.countryOfOrigin);
      setValueA('lifestage', user.lifestage);
      setValueA('phoneNumber', user.phoneNumber);
    }
  }, [user]);

  return (
    <>
      <Modal isOpen={modalOpen} onClose={onModalClose}>
        <ModalOverlay />
        <ModalContent borderRadius="20">
          <ModalCloseButton />
          <ModalHeader>
            <Center>
              <CheckCircleIcon mt={5} w="15%" h="15%" color="#0628A3" />
            </Center>
          </ModalHeader>

          <ModalBody>
            <Center fontSize="md" fontWeight="600" color="#171923">
              Your HMCC Profile is all set
            </Center>
            <Center fontSize="sm" color="#718096" textAlign="center">
              Thanks for sharing your information with us, welcome onboard!
            </Center>
          </ModalBody>
          <ModalFooter>
            <Button
              size="sm"
              color="#FFFFFF"
              background="#0628A3"
              borderRadius="10"
              variant="solid"
              w="100%"
              _hover={{
                background: '#062286',
              }}
              onClick={() => {
                history.push('/');
              }}
            >
              Return to homepage
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Container maxW="container.lg">
        <Center
          textAlign="center"
          mt="3%"
          mb="3%"
          fontWeight="900"
          fontSize={['36', '48']}
        >
          Completing your HMCC Profile
        </Center>
        <Tabs
          border="1px solid #E2E8F0"
          borderRadius="4px"
          p="4%"
          variant="unstyled"
          mb="5%"
          index={tabIndex}
        >
          <TabList border="none" pointerEvents="none">
            <Tab
              flex={1}
              fontSize="sm"
              fontWeight="500"
              borderTop="5px solid #E2E8F0"
              mr={['2%', '4%']}
              pl="0"
              alignItems={['center', 'flex-start']}
              flexDirection="column"
              _selected={{ borderColor: '#0628A3' }}
            >
              <Text mt="2" color="#0628A3">
                STEP 1
              </Text>
              <Text fontSize={['xs', 'sm']} color="#2D3748">
                Personal Profile
              </Text>
            </Tab>
            <Tab
              flex={1}
              fontSize="sm"
              fontWeight="500"
              borderTop="5px solid #E2E8F0"
              mr={['2%', '4%']}
              pl="0"
              alignItems={['center', 'flex-start']}
              flexDirection="column"
              _selected={{ borderColor: '#0628A3' }}
            >
              <Text mt="2" color="#0628A3">
                STEP 2
              </Text>
              <Text fontSize={['xs', 'sm']} color="#2D3748">
                Church Profile
              </Text>
            </Tab>
            <Tab
              flex={1}
              fontSize="sm"
              fontWeight="500"
              borderTop="5px solid #E2E8F0"
              mr={['2%', '4%']}
              pl="0"
              alignItems={['center', 'flex-start']}
              flexDirection="column"
              _selected={{ borderColor: '#0628A3' }}
            >
              <Text mt="2" color="#0628A3">
                STEP 3
              </Text>
              <Text fontSize={['xs', 'sm']} color="#2D3748">
                Review
              </Text>
            </Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <form onSubmit={handleSubmitA(submitPartA)}>
                <Stack spacing="2%">
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        First Name (and Middle Name)
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        {...registerA('firstName', formValidation)}
                        isInvalid={errorsA['firstName']}
                        placeholder="Please fill in this field"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Last Name
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        {...registerA('lastName', formValidation)}
                        isInvalid={errorsA['lastName']}
                        placeholder="Please fill in this field"
                      />
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Birthday
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Input
                        type="date"
                        size="sm"
                        borderRadius="5"
                        {...registerA('birthday', formValidation)}
                        isInvalid={errorsA['birthday']}
                        placeholder="Please fill in this field"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Country of Origin
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerA('countryOfOrigin', formValidation)}
                        isInvalid={errorsA['countryOfOrigin']}
                        placeholder="Please fill in this field"
                      >
                        {countryList.map((item) => {
                          return <option key={'co' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Lifestage
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerA('lifestage', formValidation)}
                        isInvalid={errorsA['lifestage']}
                        placeholder="Please fill in this field"
                      >
                        {lifestageList.map((item) => {
                          return <option key={'life' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Campus
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerA('campus', formValidation)}
                        isInvalid={errorsA['campus']}
                        placeholder="Please fill in this field"
                      >
                        {campusList.map((item) => {
                          return <option key={'ca' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={1} isInvalid={errorsA['phoneNumber']}>
                      <FormLabel color={formLabelColor}>
                        Phone Number
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Input
                        type="tel"
                        size="sm"
                        borderRadius="5"
                        {...registerA('phoneNumber', {
                          required: 'Please enter your phone number',
                          pattern: {
                            value: /^\+?[0-9]+$/,
                            message: 'Numbers only, with an optional + at the start',
                          },
                        })}
                        placeholder="e.g. +85291234567"
                      />
                      <FormErrorMessage>
                        {errorsA.phoneNumber?.message}
                      </FormErrorMessage>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Floor / Level
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        {...registerA('addressFloor')}
                        placeholder="This field is optional"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Room / Flat / Unit / Suite
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        {...registerA('addressFlat')}
                        placeholder="This field is optional"
                      />
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Street Address
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        {...registerA('addressStreet')}
                        placeholder="This field is optional"
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: District
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerA('addressDistrict')}
                        placeholder="This field is optional"
                      >
                        {districtList.map((item) => {
                          return <option key={'di' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={1}>
                      <FormLabel color="#2C5282">Address: Region</FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerA('addressRegion')}
                        placeholder="This field is optional"
                      >
                        {regionList.map((item) => {
                          return <option key={'re' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  <Center>
                    <Button
                      size="sm"
                      mt="5%"
                      color="#0628A3"
                      borderColor="#0628A3"
                      borderRadius="10"
                      variant="outline"
                      minW={['10%', '20%']}
                      type="submit"
                    >
                      Next
                    </Button>
                  </Center>
                </Stack>
              </form>
            </TabPanel>
            <TabPanel>
              <form onSubmit={handleSubmitB(submitPartB)}>
                <Stack spacing={['4%', '2%']}>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={2}>
                      <FormLabel color={formLabelColor}>
                        LIFE Group
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerB('lifeGroup', formValidation)}
                        isInvalid={errorsB['lifeGroup']}
                        placeholder="Please fill in this field"
                      >
                        {lifegroupList.map((item) => {
                          return <option key={'li' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={1} display={['none', 'block']}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={2}>
                      <FormLabel color={formLabelColor}>
                        Ministry Team
                        <Text as="span" color="red">
                          *
                        </Text>
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        {...registerB('ministryTeam', formValidation)}
                        isInvalid={errorsB['ministryTeam']}
                        placeholder="Please fill in this field"
                      >
                        {ministryTeamList.map((item) => {
                          return <option key={'mt' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={1} display={['none', 'block']}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={[1, 4]}>
                      <Stack direction="row">
                        <Text
                          flex={[3, 1]}
                          fontWeight="500"
                          mr="3%"
                          color="#2C5282"
                        >
                          HMCC Covenant Signing Member
                          <Text as="span" color="red">
                            *
                          </Text>
                        </Text>
                        <Box flex={[2, 1]}>
                          <Controller
                            control={controlB}
                            name={'isMember'}
                            render={({ field: { onChange, value, ref } }) => (
                              <Switch
                                onChange={onChange}
                                ref={ref}
                                isChecked={value}
                                defaultChecked={false}
                              />
                            )}
                          />
                          <Text ml="3" fontWeight="500" as="span">
                            {isMember ? 'Yes' : 'No'}
                          </Text>
                        </Box>
                      </Stack>
                      <FormHelperText>
                        An HMCC Covenant Signing Member is someone who has
                        attended HMCC’s Experiencing Membership Class and has
                        decided to sign (in-person) the Membership Declaration.
                      </FormHelperText>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  {isMember && (
                    <Stack direction={['column', 'row']} spacing="4%">
                      <Stack
                        direction={['column', 'row']}
                        spacing="4%"
                        border="1px solid #E2E8F0"
                        borderRadius="6"
                        p={['5%', '3%']}
                        pt={['5%', '2%']}
                        flex={[1, 4]}
                      >
                        <FormControl
                          isInvalid={errorsB['membershipRecognitionDate']}
                        >
                          <FormLabel color="#2C5282">
                            Recognition Date
                            <Text as="span" color="red">
                              *
                            </Text>
                          </FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            {...registerB('membershipRecognitionDate', {
                              validate: (value, formValues) =>
                                !formValues.isMember ||
                                !!value ||
                                'Please enter your recognition date',
                            })}
                          />
                          <FormErrorMessage>
                            {errorsB.membershipRecognitionDate?.message}
                          </FormErrorMessage>
                        </FormControl>
                        <FormControl>
                          <FormLabel color="#2C5282">
                            Last Recommitment Date
                          </FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            {...registerB('membershipRecommitmentDate')}
                            placeholder="Please fill in this field"
                          />
                        </FormControl>
                      </Stack>
                      <Box flex={[0, 1]}></Box>
                    </Stack>
                  )}
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={[1, 4]}>
                      <Stack direction="row">
                        <Text
                          flex={[3, 1]}
                          fontWeight="500"
                          mr="3%"
                          color="#2C5282"
                        >
                          Baptised
                          <Text as="span" color="red">
                            *
                          </Text>
                        </Text>
                        <Box flex={[2, 1]}>
                          <Controller
                            control={controlB}
                            name={'isBaptised'}
                            render={({ field: { onChange, value, ref } }) => (
                              <Switch
                                onChange={onChange}
                                ref={ref}
                                isChecked={value}
                                defaultValue={false}
                              />
                            )}
                          />
                          <Text ml="3" fontWeight="500" as="span">
                            {isBaptised ? 'Yes' : 'No'}
                          </Text>
                        </Box>
                      </Stack>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  {isBaptised && (
                    <Stack direction={['column', 'row']} spacing="4%">
                      <Stack
                        direction={['column', 'row']}
                        spacing="4%"
                        border="1px solid #E2E8F0"
                        borderRadius="6"
                        p={['5%', '3%']}
                        pt={['5%', '2%']}
                        flex={[1, 4]}
                      >
                        <FormControl>
                          <FormLabel color="#2C5282">Baptism Place</FormLabel>
                          <Input
                            size="sm"
                            borderRadius="5"
                            {...registerB('baptismPlace')}
                            placeholder="Optional but please fill in if you can!"
                          />
                          <FormHelperText>
                            ‘HMCC Hong Kong’ if you are baptised with us,
                            otherwise state where you were baptised or the name
                            of your previous home church.
                          </FormHelperText>
                        </FormControl>
                        <FormControl isInvalid={errorsB['baptismDate']}>
                          <FormLabel color="#2C5282">
                            Baptism Date
                            <Text as="span" color="red">
                              *
                            </Text>
                          </FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            {...registerB('baptismDate', {
                              validate: (value, formValues) =>
                                !formValues.isBaptised ||
                                !!value ||
                                'Please enter your baptism date',
                            })}
                          />
                          <FormErrorMessage>
                            {errorsB.baptismDate?.message}
                          </FormErrorMessage>
                          <FormHelperText>
                            To the best of your memory :)
                          </FormHelperText>
                        </FormControl>
                      </Stack>
                      <Box flex={[0, 1]}></Box>
                    </Stack>
                  )}
                  <Flex>
                    <Button
                      size="sm"
                      mt="1"
                      color="#0628A3"
                      borderColor="#0628A3"
                      borderRadius="10"
                      variant="outline"
                      minW={['50%', '20%']}
                      onClick={() => {
                        setTabIndex(0);
                      }}
                    >
                      Previous Page
                    </Button>
                    <Button
                      size="sm"
                      ml="2%"
                      mt="1"
                      color="#FFFFFF"
                      background="#0628A3"
                      borderRadius="10"
                      variant="solid"
                      minW={['50%', '20%']}
                      type="submit"
                      _hover={{
                        background: '#062286',
                      }}
                    >
                      Review
                    </Button>
                  </Flex>
                </Stack>
              </form>
            </TabPanel>
            <TabPanel>
              <form onSubmit={reviewHandleSubmit(submitValidatedData)}>
                <Stack spacing="2%">
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        First Name (and Middle Name)
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('firstName')}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>Last Name</FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('lastName')}
                      />
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>Birthday</FormLabel>
                      <Input
                        type="date"
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('birthday')}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Country of Origin
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('countryOfOrigin')}
                      >
                        {countryList.map((item) => {
                          return <option key={'co' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>Lifestage</FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('lifestage')}
                      >
                        {lifestageList.map((item) => {
                          return <option key={'life' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>Campus</FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('campus')}
                      >
                        {campusList.map((item) => {
                          return <option key={'ca' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={1}>
                      <FormLabel color={formLabelColor}>Phone Number</FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('phoneNumber')}
                      />
                    </FormControl>
                    <Box flex={1}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Floor / Level
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('addressFloor')}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Room / Flat / Unit / Suite
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('addressFlat')}
                      />
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: Street Address
                      </FormLabel>
                      <Input
                        size="sm"
                        borderRadius="5"
                        isReadOnly
                        {...reviewRegister('addressStreet')}
                      />
                    </FormControl>
                    <FormControl>
                      <FormLabel color={formLabelColor}>
                        Address: District
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('addressDistrict')}
                      >
                        {districtList.map((item) => {
                          return <option key={'di' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={1}>
                      <FormLabel color="#2C5282">Address: Region</FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('addressRegion')}
                      >
                        {regionList.map((item) => {
                          return <option key={'re' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={2}>
                      <FormLabel color={formLabelColor}>LIFE Group</FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('lifeGroup')}
                      >
                        {lifegroupList.map((item) => {
                          return <option key={'li' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={1}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={[1, 2]}>
                      <FormLabel color={formLabelColor}>
                        Ministry Team
                      </FormLabel>
                      <Select
                        size="sm"
                        borderRadius="5"
                        pointerEvents="none"
                        {...reviewRegister('ministryTeam')}
                      >
                        {ministryTeamList.map((item) => {
                          return <option key={'mt' + item}>{item}</option>;
                        })}
                      </Select>
                    </FormControl>
                    <Box flex={1}></Box>
                  </Stack>
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={[1, 4]}>
                      <Stack direction="row">
                        <Text
                          flex={[3, 1]}
                          fontWeight="500"
                          mr="3%"
                          color="#2C5282"
                        >
                          HMCC Covenant Signing Member
                        </Text>
                        <Box flex={[2, 1]}>
                          <Controller
                            control={reviewControl}
                            name={'isMember'}
                            render={({ field: { onChange, value, ref } }) => (
                              <Switch
                                onChange={onChange}
                                ref={ref}
                                isChecked={value}
                                defaultChecked={false}
                                isReadOnly
                              />
                            )}
                          />
                          <Text ml="3" fontWeight="500" as="span">
                            {isMember ? 'Yes' : 'No'}
                          </Text>
                        </Box>
                      </Stack>
                      <FormHelperText>
                        An HMCC Covenant Signing Member is someone who has
                        attended HMCC’s Experiencing Membership Class and has
                        decided to sign (in-person) the Membership Declaration{' '}
                      </FormHelperText>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  {isMember && (
                    <Stack direction={['column', 'row']} spacing="4%">
                      <Stack
                        direction={['column', 'row']}
                        spacing="4%"
                        border="1px solid #E2E8F0"
                        borderRadius="6"
                        p={['5%', '3%']}
                        pt={['5%', '2%']}
                        flex={[1, 4]}
                      >
                        <FormControl>
                          <FormLabel color="#2C5282">
                            Recognition Date
                          </FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            isReadOnly
                            {...reviewRegister('membershipRecognitionDate')}
                          />
                        </FormControl>
                        <FormControl>
                          <FormLabel color="#2C5282">
                            Last Recommitment Date
                          </FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            isReadOnly
                            {...reviewRegister('membershipRecommitmentDate')}
                          />
                        </FormControl>
                      </Stack>
                      <Box flex={[0, 1]}></Box>
                    </Stack>
                  )}
                  <Stack direction={['column', 'row']} spacing="4%">
                    <FormControl flex={[1, 4]}>
                      <Stack direction="row">
                        <Text
                          flex={[3, 1]}
                          fontWeight="500"
                          mr="3%"
                          color="#2C5282"
                        >
                          Baptised
                        </Text>
                        <Box flex={[2, 1]}>
                          <Controller
                            control={reviewControl}
                            name={'isBaptised'}
                            render={({ field: { onChange, value, ref } }) => (
                              <Switch
                                onChange={onChange}
                                ref={ref}
                                isChecked={value}
                                defaultChecked={false}
                                isReadOnly
                              />
                            )}
                          />
                          <Text ml="3" fontWeight="500" as="span">
                            {isBaptised ? 'Yes' : 'No'}
                          </Text>
                        </Box>
                      </Stack>
                    </FormControl>
                    <Box flex={[0, 1]}></Box>
                  </Stack>
                  {isBaptised && (
                    <Stack direction={['column', 'row']} spacing="4%">
                      <Stack
                        direction={['column', 'row']}
                        spacing="4%"
                        border="1px solid #E2E8F0"
                        borderRadius="6"
                        p={['5%', '3%']}
                        pt={['5%', '2%']}
                        flex={[1, 4]}
                      >
                        <FormControl>
                          <FormLabel color="#2C5282">Baptism Place</FormLabel>
                          <Input
                            size="sm"
                            borderRadius="5"
                            isReadOnly
                            {...reviewRegister('baptismPlace')}
                          />
                          <FormHelperText>
                            ‘HMCC Hong Kong’ if you are baptised with us,
                            otherwise state where you were baptised or the name
                            of your previous home church.
                          </FormHelperText>
                        </FormControl>
                        <FormControl>
                          <FormLabel color="#2C5282">Baptism Date</FormLabel>
                          <Input
                            size="sm"
                            type="date"
                            borderRadius="5"
                            isReadOnly
                            {...reviewRegister('baptismDate')}
                          />
                          <FormHelperText>
                            To the best of your memory :)
                          </FormHelperText>
                        </FormControl>
                      </Stack>
                      <Box flex={[0, 1]}></Box>
                    </Stack>
                  )}
                  <Flex>
                    <Button
                      size="sm"
                      mt="1"
                      color="#0628A3"
                      borderColor="#0628A3"
                      borderRadius="10"
                      variant="outline"
                      minW={['50%', '20%']}
                      onClick={() => {
                        setTabIndex(1);
                      }}
                      isDisabled={isReviewSubmitting}
                    >
                      Previous Page
                    </Button>
                    <Button
                      size="sm"
                      ml="2%"
                      mt="1"
                      color="#FFFFFF"
                      background="#0628A3"
                      borderRadius="10"
                      variant="solid"
                      minW={['50%', '20%']}
                      _hover={{
                        background: '#062286',
                      }}
                      type="submit"
                      isLoading={isReviewSubmitting}
                    >
                      Save Profile
                    </Button>
                  </Flex>
                </Stack>
              </form>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Container>
    </>
  );
};

export default CompleteUserProfileContainer;
