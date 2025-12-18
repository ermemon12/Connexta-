import { useState } from 'react';
import { useQuery } from '@apollo/client';
import {
  Box,
  Flex,
  Spinner,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Heading,
  Text,
} from '@chakra-ui/react';
import { ChevronDownIcon } from '@chakra-ui/icons';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import RideList from '../components/RideList';
import RideForm from '../components/RideForm';
import Layout from '../components/Layout';
import Hero from '../components/Hero';

import { QUERY_RIDES } from '../utils/queries';

const Home = () => {
  const { loading, data } = useQuery(QUERY_RIDES);
  const rides = data?.rides || [];

  const [filter, setFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState(null);

  const filteredRides = rides
    .filter((ride) => {
      if (filter === 'all') return true;
      if (filter === 'driver') return ride.isDriver;
      if (filter === 'passenger') return !ride.isDriver;
      if (filter === 'women') return ride.womenOnly === true;
      return true;
    })
    .filter((ride) => {
      if (!selectedDate) return true;
      return new Date(ride.date).toDateString() === selectedDate.toDateString();
    });

  const getButtonColorScheme = (value) =>
    filter === value ? 'pink' : 'blackAlpha';

  return (
    <Layout>
      <Hero />

      <Flex
        direction="column"
        align="center"
        width="100%"
        mt={6}
        px={{ base: 2, md: 0 }}
      >
        {/* Ride Form */}
        <Box width="100%" mb={6}>
          <RideForm />
        </Box>

        {/* Heading + Filters */}
        <Flex
          width="100%"
          justify="space-between"
          align="center"
          mb={4}
          flexWrap="wrap"
          gap={4}
        >
          <Box>
            <Heading as="h3" size="md">
              {filteredRides.length > 0
                ? 'Available Rides'
                : 'No Rides Available'}
            </Heading>
            <Text fontSize="sm" color="gray.500">
              Find safe, affordable, and trusted rides
            </Text>
          </Box>

          <Menu placement="bottom-end">
            <MenuButton
              as={Button}
              rightIcon={<ChevronDownIcon />}
              borderRadius="full"
              px={6}
              colorScheme={getButtonColorScheme(filter)}
            >
              Filters
            </MenuButton>

            <MenuList borderRadius="xl" boxShadow="lg">
              <MenuItem
                onClick={() => setFilter('all')}
                fontWeight={filter === 'all' ? 'bold' : 'normal'}
              >
                All Rides
              </MenuItem>

              <MenuItem
                onClick={() => setFilter('driver')}
                fontWeight={filter === 'driver' ? 'bold' : 'normal'}
              >
                Driver
              </MenuItem>

              <MenuItem
                onClick={() => setFilter('passenger')}
                fontWeight={filter === 'passenger' ? 'bold' : 'normal'}
              >
                Passenger
              </MenuItem>

              <MenuItem
                onClick={() => setFilter('women')}
                fontWeight={filter === 'women' ? 'bold' : 'normal'}
                color="pink.500"
              >
                👩 Women-Only Rides
              </MenuItem>

              <MenuDivider />

              <Box px={4} py={2} textAlign="center">
                <DatePicker
                  selected={selectedDate}
                  onChange={setSelectedDate}
                  placeholderText="Select Date"
                  dateFormat="yyyy-MM-dd"
                  isClearable
                  customInput={
                    <Button
                      borderRadius="full"
                      colorScheme={selectedDate ? 'pink' : 'blackAlpha'}
                      minWidth="200px"
                    >
                      {selectedDate
                        ? selectedDate.toDateString()
                        : 'Select Date'}
                    </Button>
                  }
                />
              </Box>
            </MenuList>
          </Menu>
        </Flex>

        {/* Ride List */}
        <Box width="100%">
          {loading ? (
            <Flex justify="center" py={10}>
              <Spinner size="xl" />
            </Flex>
          ) : (
            <RideList rides={filteredRides} />
          )}
        </Box>
      </Flex>
    </Layout>
  );
};

export default Home;
