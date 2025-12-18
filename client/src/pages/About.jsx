import { Box, Heading, Text, Divider, VStack } from '@chakra-ui/react';
import Layout from '../components/Layout';

const About = () => {
  return (
    <Layout>
      <Box
        mt={6}
        p={{ base: 5, md: 8 }}
        borderRadius="3xl"
        bg="linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)"
        boxShadow="lg"
        transition="all 0.3s ease"
        _hover={{ boxShadow: '2xl' }}
        flex="1"
      >
        <VStack spacing={4}>
          <Heading
            as="h1"
            size="xl"
            textAlign="center"
            bgGradient="linear(to-r, purple.500, pink.500)"
            bgClip="text"
            fontWeight="bold"
          >
            About Connexta
          </Heading>

          <Divider
            w="80px"
            borderWidth="3px"
            borderColor="pink.400"
            borderRadius="full"
          />
        </VStack>

        <VStack spacing={5} mt={6}>
          <Text fontSize="lg" lineHeight="1.8" color="gray.700" textAlign="justify">
            Connexta is a <b>women-first carpooling platform</b> built to address
            the safety, affordability, and accessibility challenges faced by women
            in urban transportation. Rising travel costs, overcrowded public
            transport, and security concerns often restrict women’s independent
            mobility — and we are here to change that.
          </Text>

          <Text fontSize="lg" lineHeight="1.8" color="gray.700" textAlign="justify">
            By connecting <b>verified drivers and passengers</b> traveling in the
            same direction, CarPoolHub enables trusted ride-sharing that lowers
            expenses, reduces traffic congestion, and minimizes environmental
            impact — all while prioritizing comfort and trust.
          </Text>

          <Text fontSize="lg" lineHeight="1.8" color="gray.700" textAlign="justify">
            Our platform is powered by <b>AI-assisted safety features</b>, including
            real-time route monitoring, intelligent alerts, and emergency response
            support. These features enhance commuter confidence, especially during
            early morning and late evening travel.
          </Text>

          <Text fontSize="lg" lineHeight="1.8" color="gray.700" textAlign="justify">
            More than just a mobility solution, CarPoolHub is a step toward
            <b> safer, greener, and more inclusive urban living</b>. By empowering
            women with reliable transportation choices, we promote independence,
            economic participation, and sustainable communities.
          </Text>
        </VStack>
      </Box>
    </Layout>
  );
};

export default About;
