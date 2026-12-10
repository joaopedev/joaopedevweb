import {
  Badge,
  Divider,
  Stack,
  Text,
  Container,
  Box,
  HStack,
  Heading,
  SimpleGrid,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import ProfileArray from "./ProfileArray";
import skillGroups from "../skills.json";

export default function About({ color }) {
  const profile = ProfileArray();
    return (
      <>
        <Container maxW={"3xl"} id="about">
          <Stack
            as={Box}
            textAlign={"center"}
            spacing={{ base: 8, md: 14 }}
            pb={{ base: 20, md: 36 }}
          >
            <Stack align="center" direction="row" px={4}>
              <HStack>
                <Text fontWeight={800}>About</Text>
              </HStack>
              <Divider orientation="horizontal" />
            </Stack>
            <Text color={"gray.600"} fontSize={"xl"} px={4}>
              {profile.about}
            </Text>
            <Stack px={4} spacing={5} textAlign="left">
              <Heading size="md">Technical Skills</Heading>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                {skillGroups.map(({ title, color, skills }) => (
                  <Stack key={title} spacing={2}>
                    <Heading as="h3" size="sm">{title}</Heading>
                    <Wrap spacing={2}>
                      {skills.map((skill) => (
                        <WrapItem key={skill}>
                          <Badge colorScheme={color} whiteSpace="normal" textTransform="none">
                            {skill}
                          </Badge>
                        </WrapItem>
                      ))}
                    </Wrap>
                  </Stack>
                ))}
              </SimpleGrid>
            </Stack>
          </Stack>
        </Container>
      </>
    );
}

