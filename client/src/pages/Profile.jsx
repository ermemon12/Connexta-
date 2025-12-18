import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import {
  Box,
  Heading,
  Spinner,
  Button,
  Flex,
  Text,
  Divider,
} from '@chakra-ui/react';

import RideList from '../components/RideList';
import Layout from '../components/Layout';

import { QUERY_USER, QUERY_ME, QUERY_RIDES } from '../utils/queries';
import { REMOVE_RIDE } from '../utils/mutations';

import Auth from '../utils/auth';

const Profile = () => {
  const { username: userParam } = useParams();
  const [currentFilter, setCurrentFilter] = useState('yourRides');

  const { loading, data } = useQuery(userParam ? QUERY_USER : QUERY_ME, {
    variables: { username: userParam },
  });

  const { data: rideData, loading: rideLoading } = useQuery(QUERY_RIDES);

  const [removeRide] = useMutation(REMOVE_RIDE, {
    refetchQueries: [
      { query: QUERY_RIDES },
      {
        query: userParam ? QUERY_USER : QUERY_ME,
        variables: { username: userParam },
      },
    ],
  });

  const user = data?.me || data?.user || {};
  const currentUser = Auth.loggedIn()
    ? Auth.getProfile().data.username
    : null;

  if (loading || rideLoading) {
    return (
      <Flex justify="center" py={20}>
        <Spinner size="xl" />
      </Flex>
    );
  }

  const handleRemoveRide = async (rideId) => {
    try {
      await removeRide({ variables: { rideId } });
    } catch (err) {
      console.error(err);
    }
  };

  const userRides =
    rideData?.rides?.filter(
      (ride) => ride.rideAuthor === user.username
    ) || [];

  const commentedRides =
    rideData?.rides?.filter((ride) =>
      ride.comments.some(
        (comment) => comment.commentAuthor === currentUser
      )
    ) || [];

  return (
    <Layout>
      {/* Profile Header */}
      <Box
        textAlign="center"
        mb={8}
        p={6}
        borderRadius="3xl"
        bg="linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)"
        boxShadow="lg"
      >
        <Heading
          as="h2"
          size="lg"
          bgGradient="linear(to-r, purple.500, pink.500)"
          bgClip="text"
        >
          {userParam ? `${user.username}'s Profile` : 'Your Profile'}
        </Heading>
        <Text fontSize="sm" color="gray.600" mt={1}>
          Manage your rides and activity
        </Text>
      </Box>

      {/* Filter Tabs */}
      <Flex
        justify="center"
        gap={4}
        mb={6}
        flexWrap="wrap"
      >
        <Button
          borderRadius="full"
          px={6}
          onClick={() => setCurrentFilter('yourRides')}
          colorScheme={currentFilter === 'yourRides' ? 'pink' : 'blackAlpha'}
        >
          Your Rides
        </Button>

        <Button
          borderRadius="full"
          px={6}
          onClick={() => setCurrentFilter('commentedRides')}
          colorScheme={
            currentFilter === 'commentedRides'
              ? 'pink'
              : 'blackAlpha'
          }
        >
          Your Comments
        </Button>
      </Flex>

      <Divider mb={6} />

      {/* Content */}
      <Box mb={10}>
        {currentFilter === 'yourRides' && (
          <>
            <Heading as="h3" size="md" mb={4}>
              Rides You’ve Created
            </Heading>

            {userRides.length > 0 ? (
              <RideList
                rides={userRides}
                showUsername
                handleRemoveRide={handleRemoveRide}
              />
            ) : (
              <Text color="gray.500">
                You haven’t created any rides yet.
              </Text>
            )}
          </>
        )}

        {currentFilter === 'commentedRides' && (
          <>
            <Heading as="h3" size="md" mb={4}>
              Rides You’ve Commented On
            </Heading>

            {commentedRides.length > 0 ? (
              <RideList
                rides={commentedRides}
                showUsername
              />
            ) : (
              <Text color="gray.500">
                You haven’t commented on any rides yet.
              </Text>
            )}
          </>
        )}
      </Box>
    </Layout>
  );
};

export default Profile;
