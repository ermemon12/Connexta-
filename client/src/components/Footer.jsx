import {
  Box,
  Flex,
  Text,
  VStack,
  Heading,
  Divider,
  Stack,
  Link as ChakraLink,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <Box
      as="footer"
      w="100%"
      mt="auto"
      bg="linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)"
      color="gray.700"
      py={10}
    >
      <Box maxW="1000px" mx="auto" px={6}>
        <Divider mb={8} borderColor="gray.300" />

        <Stack
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="flex-start"
          spacing={{ base: 10, md: 6 }}
        >
          {/* Left Section - Brand */}
          <VStack
            spacing={3}
            align={{ base: 'center', md: 'flex-start' }}
            order={{ base: 3, md: 1 }}
          >
            <Flex align="center">
              <img src={Logo} alt="logo" width="28px" />
              <Text
                ml={2}
                fontSize="2xl"
                fontWeight="bold"
                bgGradient="linear(to-r, purple.500, pink.500)"
                bgClip="text"
              >
                Connexta
              </Text>
            </Flex>

            <Text fontSize="sm" textAlign={{ base: 'center', md: 'left' }}>
              Made with{' '}
              <span role="img" aria-label="heart">
                ❤️
              </span>{' '}
              by <b>Team Cognitive Catalysts</b>
            </Text>

            <Text fontSize="xs" color="gray.500">
              © {new Date().getFullYear()} CarPoolHub. All rights reserved.
            </Text>
          </VStack>

          {/* Center Section - About */}
          <VStack
            spacing={3}
            maxW="320px"
            textAlign="center"
            order={{ base: 2, md: 2 }}
          >
            <Heading as="h4" size="md">
              About Connexta
            </Heading>
            <Text fontSize="sm" color="gray.600">
              A women-first, AI-powered carpooling platform focused on safety,
              affordability, and sustainable urban mobility. Travel smarter,
              safer, and together.
            </Text>
          </VStack>

          {/* Right Section - Quick Links */}
          <VStack
            spacing={3}
            align={{ base: 'center', md: 'flex-end' }}
            order={{ base: 1, md: 3 }}
          >
            <Heading as="h4" size="md">
              Quick Links
            </Heading>

            <ChakraLink
              as={Link}
              to="/"
              _hover={{ color: 'pink.500', textDecoration: 'none' }}
            >
              Home
            </ChakraLink>

            <ChakraLink
              as={Link}
              to="/about"
              _hover={{ color: 'pink.500', textDecoration: 'none' }}
            >
              About
            </ChakraLink>

            <ChakraLink
              as={Link}
              to="/support"
              _hover={{ color: 'pink.500', textDecoration: 'none' }}
            >
              Support
            </ChakraLink>
          </VStack>
        </Stack>
      </Box>
    </Box>
  );
};

export default Footer;
