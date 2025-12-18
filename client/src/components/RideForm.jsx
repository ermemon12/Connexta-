import { useState } from 'react';
import { useMutation } from '@apollo/client';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Text,
  useToast,
  useDisclosure,
  Switch,
  HStack,
  Flex,
  InputGroup,
  InputLeftElement,
  VStack,
  Badge,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import { CalendarIcon, TimeIcon } from '@chakra-ui/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faMapMarker } from '@fortawesome/free-solid-svg-icons';

import { ADD_RIDE } from '../utils/mutations';
import { QUERY_RIDES, QUERY_ME } from '../utils/queries';
import Auth from '../utils/auth';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import AutocompleteInput from '../components/AutocompleteInput';

const RideForm = () => {
  const {
    isOpen: isLoginOpen,
    onOpen: onLoginOpen,
    onClose: onLoginClose,
  } = useDisclosure();

  const {
    isOpen: isSignupOpen,
    onOpen: onSignupOpen,
    onClose: onSignupClose,
  } = useDisclosure();

  // Form state
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isDriver, setIsDriver] = useState(false);

  // UI-only state (backend later)
  const [womenOnly, setWomenOnly] = useState(false);

  const [addRide, { error }] = useMutation(ADD_RIDE, {
    refetchQueries: [{ query: QUERY_RIDES }, { query: QUERY_ME }],
  });

  const toast = useToast();

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!origin || !destination || !date || !time) {
      toast({
        title: 'Incomplete form',
        description: 'Please fill all fields before submitting.',
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
      return;
    }

    try {
      const formattedDate = format(new Date(date), 'MMM, dd yyyy');

      await addRide({
        variables: {
          origin,
          destination,
          date: formattedDate,
          time,
          isDriver,
          rideAuthor: Auth.getProfile().data.username,
        },
      });

      setOrigin('');
      setDestination('');
      setDate('');
      setTime('');
      setIsDriver(false);
      setWomenOnly(false);

      toast({
        title: 'Ride posted',
        description: 'Your ride has been added successfully.',
        status: 'success',
        duration: 4000,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: err.message,
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <Box
      p={{ base: 5, md: 7 }}
      borderRadius="3xl"
      bg="linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)"
      border="1px solid"
      borderColor="gray.200"
      boxShadow="lg"
      width="100%"
      mx="auto"
    >
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
          display: none;
        }
      `}</style>

      <form onSubmit={handleFormSubmit}>
        <VStack spacing={5}>
          {/* Title */}
          <Box textAlign="center">
            <Text
              fontSize="xl"
              fontWeight="bold"
              bgGradient="linear(to-r, purple.500, pink.500)"
              bgClip="text"
            >
              Plan a Safe Ride
            </Text>
            <Text fontSize="sm" color="gray.600">
              Share rides that are affordable, trusted, and secure
            </Text>
          </Box>

          {/* Origin */}
          <FormControl>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <FontAwesomeIcon icon={faGlobe} color="#CBD5E0" />
              </InputLeftElement>
              <AutocompleteInput
                placeholder="Origin"
                value={origin}
                onChange={(value) => setOrigin(value)}
                rounded="full"
              />
            </InputGroup>
          </FormControl>

          {/* Destination */}
          <FormControl>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <FontAwesomeIcon icon={faMapMarker} color="#CBD5E0" />
              </InputLeftElement>
              <AutocompleteInput
                placeholder="Destination"
                value={destination}
                onChange={(value) => setDestination(value)}
                rounded="full"
              />
            </InputGroup>
          </FormControl>

          {/* Date */}
          <FormControl>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <CalendarIcon color="gray.300" />
              </InputLeftElement>
              <Input
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                rounded="full"
                onClick={(e) => e.target.showPicker()}
              />
            </InputGroup>
          </FormControl>

          {/* Time */}
          <FormControl>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <TimeIcon color="gray.300" />
              </InputLeftElement>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                rounded="full"
                onClick={(e) => e.target.showPicker()}
              />
            </InputGroup>
          </FormControl>

          {/* Toggles */}
          <Flex
            w="100%"
            justify="space-between"
            align="center"
            flexWrap="wrap"
            gap={4}
          >
            <HStack spacing={2}>
              <FormLabel mb="0" color="gray.600">
                Are you a driver?
              </FormLabel>
              <Switch
                isChecked={isDriver}
                onChange={() => setIsDriver(!isDriver)}
                sx={{
                  'span.chakra-switch__track': {
                    backgroundColor: isDriver ? 'blue.500' : 'gray.400',
                  },
                }}
              />
            </HStack>

            <HStack spacing={2}>
              <FormLabel mb="0" color="gray.600">
                Women-only ride
              </FormLabel>
              <Switch
                isChecked={womenOnly}
                onChange={() => setWomenOnly(!womenOnly)}
                sx={{
                  'span.chakra-switch__track': {
                    backgroundColor: womenOnly ? 'pink.400' : 'gray.400',
                  },
                }}
              />
            </HStack>

            <Button
              type="submit"
              colorScheme="pink"
              rounded="full"
              px={8}
            >
              Post Ride
            </Button>
          </Flex>

          {/* Women-only hint */}
          {womenOnly && (
            <Badge
              colorScheme="pink"
              variant="subtle"
              px={4}
              py={1}
              borderRadius="full"
            >
              👩 This ride will be highlighted as women-only
            </Badge>
          )}

          {error && <Text color="red.500">{error.message}</Text>}
        </VStack>
      </form>

      {!Auth.loggedIn() && (
        <Box mt={5} textAlign="center">
          <Text fontSize="sm">
            Please{' '}
            <Button variant="link" colorScheme="pink" onClick={onLoginOpen}>
              login
            </Button>{' '}
            or{' '}
            <Button variant="link" colorScheme="pink" onClick={onSignupOpen}>
              signup
            </Button>{' '}
            to post a ride.
          </Text>
          <Login isOpen={isLoginOpen} onClose={onLoginClose} />
          <Signup isOpen={isSignupOpen} onClose={onSignupClose} />
        </Box>
      )}
    </Box>
  );
};

export default RideForm;
