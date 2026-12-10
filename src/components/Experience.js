import {
  Badge,
  Divider,
  Stack,
  Text,
  Container,
  Box,
  HStack,
  Card,
  CardHeader,
  CardBody,
  Flex,
  Image,
  List,
  ListItem,
  ListIcon,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { ChevronRightIcon } from "@chakra-ui/icons";
import { Fade } from "react-reveal";
import { useState, useEffect } from "react";
import ExperienceArray from "./ExperienceArray";
import TagsArray from "./TagsArray";

export default function Experience({ color }) {
  const experience = ExperienceArray();
  const options = TagsArray("ExperienceTags");
  const [selected, setSelected] = useState("");

  useEffect(() => {
    if (options.length > 0) {
      setSelected(options[0].value);
    }
  }, [options]);
  
  return (
    <>
      <Container maxW={"3xl"} id="experience">
        <Stack
          as={Box}
          textAlign={"center"}
          spacing={{ base: 8, md: 14 }}
          pb={{ base: 20, md: 36 }}
        >
          <Stack align="center" direction="row" px={4}>
            <HStack>
              <Text fontWeight={800}>Experience</Text>
            </HStack>
            <Divider orientation="horizontal" />
          </Stack>
          <Stack px={4} spacing={4}>
            {experience
              .filter((exp) => exp.tags.includes(selected))
              .map((exp) => (
                <Fade key={exp.company} bottom>
                  <Card size="sm">
                    <CardHeader>
                      <Flex
                        justifyContent="space-between"
                        direction={{ base: "column", sm: "row" }}
                        gap={2}
                        textAlign="left"
                      >
                        <HStack>
                          {exp.image && <Image src={exp.image} alt="" h={50} />}
                          <Box>
                            <Text fontWeight={600}>{exp.company}</Text>
                            <Text>{exp.position}</Text>
                          </Box>
                        </HStack>
                        <Text fontWeight={300}>
                          {exp.duration}
                        </Text>
                      </Flex>
                    </CardHeader>
                    {(exp.badges.length > 0 || exp.listItems.length > 0) && (
                      <CardBody>
                        <Stack spacing={3} textAlign="left">
                          {exp.listItems.length > 0 && (
                            <List spacing={3}>
                              {exp.listItems.map((item) => (
                                <ListItem key={item}>
                                  <ListIcon
                                    boxSize={6}
                                    as={ChevronRightIcon}
                                    color={`${color}.500`}
                                  />
                                  {item}
                                </ListItem>
                              ))}
                            </List>
                          )}
                          {exp.badges.length > 0 && (
                            <Wrap spacing={2}>
                              {exp.badges.map(({ name, colorScheme }) => (
                                <WrapItem key={name}>
                                  <Badge colorScheme={colorScheme} whiteSpace="normal" textTransform="none">
                                    {name}
                                  </Badge>
                                </WrapItem>
                              ))}
                            </Wrap>
                          )}
                        </Stack>
                      </CardBody>
                    )}
                  </Card>
                </Fade>
              ))}
          </Stack>
        </Stack>
      </Container>
    </>
  );
}
