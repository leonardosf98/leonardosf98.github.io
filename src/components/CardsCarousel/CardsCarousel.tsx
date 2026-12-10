import { useId, useState } from "react";
import { Carousel } from "@mantine/carousel";
import prRiskTier from "../../assets/pr-risk-tier.png";
import lex from "../../assets/lex.gif";
import agroraculum from "../../assets/agroraculum.png";
import auctionPlatform from "../../assets/auction-platform.webp";
import communityLibrary from "../../assets/community-library.webp";
import marigilLandingPage from "../../assets/marigil-landing-page.png";
import brewspot from "../../assets/brewspot.png";

import { ActionIcon, Paper, Text, Title, Button, rem, Group } from "@mantine/core";
import { IconInfoCircle, IconX } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import classes from "./CardsCarousel.module.css";
import { Container } from "@mantine/core";

interface CardProps {
  id: string;
  image: string;
  title: string;
  category: string;
  imagePosition?: string;
  link?: string;
  website?: string;
  repo?: string;
}

function Card({ id, image, title, category, imagePosition, link, website, repo }: CardProps) {
  const { t } = useTranslation();
  const [storyOpen, setStoryOpen] = useState(false);
  const storyId = useId();
  return (
    <Paper
      shadow="md"
      radius="md"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.7) 30%, rgba(0, 0, 0, 0.25) 55%, rgba(0, 0, 0, 0.55)), url(${image})`,
        backgroundPosition: imagePosition ?? "center",
      }}
      className={classes.card}
      data-story-open={storyOpen || undefined}
    >
      <ActionIcon
        className={classes.storyToggle}
        variant="white"
        color="dark"
        radius="xl"
        size="lg"
        aria-label={t(storyOpen ? "projects.hideStory" : "projects.showStory")}
        aria-expanded={storyOpen}
        aria-controls={storyId}
        onClick={() => setStoryOpen((open) => !open)}
      >
        {storyOpen ? <IconX size={18} /> : <IconInfoCircle size={20} />}
      </ActionIcon>
      <div className={classes.heading}>
        <Text className={classes.category} size="xs">
          {category}
        </Text>
        <Title order={3} className={classes.title}>
          {title}
        </Title>
      </div>
      <Text id={storyId} className={classes.story}>
        {t(`projects.stories.${id}`)}
      </Text>
      <Group className={classes.actions}>
        {link && (
          <Button
            component="a"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            variant="white"
            color="dark"
          >
            {t("projects.accessProject")}
          </Button>
        )}
        {website && (
          <Button
            component="a"
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            variant="white"
            color="dark"
          >
            {t("projects.accessWebsite")}
          </Button>
        )}
        {repo && (
          <Button
            component="a"
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            variant="white"
            color="dark"
          >
            {t("projects.accessRepo")}
          </Button>
        )}
      </Group>
    </Paper>
  );
}

const data = [
  {
    id: "brewspot",
    image: brewspot,
    title: "BrewSpot",
    category: "Flutter - Supabase - SQLite offline - AdMob",
    imagePosition: "left center",
    link: "https://play.google.com/store/apps/details?id=dev.leonardosouza.brewspot",
    website: "https://brewspot.leonardosouza.dev/",
  },
  {
    id: "agroraculum",
    image: agroraculum,
    title: "AgrOraculum",
    category: "Vue 3 - FastAPI - Flutter - NDVI/EVI - Mapas",
    imagePosition: "center",
    link: "https://agroraculum.leonardosouza.dev/",
  },
  {
    id: "prRiskTier",
    image: prRiskTier,
    title: "PR Risk Tier",
    category: "Python - GitHub Actions - CI/CD",
    imagePosition: "center",
    repo: "https://github.com/leonardosf98/pr-risk-tier",
  },
  {
    id: "auctionPlatform",
    image: auctionPlatform,
    title: "Distributed Auction Platform",
    category: "Java - Spring Boot - ActiveMQ Artemis - PostgreSQL - Vue 3",
    imagePosition: "right top",
    repo: "https://github.com/leonardosf98/distributed-auction-platform",
  },
  {
    id: "communityLibrary",
    image: communityLibrary,
    title: "Community Library",
    category: "Haskell - Yesod - Next.js - PostgreSQL",
    imagePosition: "center top",
    repo: "https://github.com/leonardosf98/yesod-biblioteca",
  },
  {
    id: "lex",
    image: lex,
    title: "AWS Lex & Python",
    category: "Python - Vue - AWS",
    repo: "https://github.com/leonardosf98/lex_python",
  },
  {
    id: "marigil",
    image: marigilLandingPage,
    title: "Mari Gil — Landing Page",
    category: "Nuxt 4 - Vue 3 - Tailwind - TikTok Shop UGC",
    imagePosition: "center top",
    link: "https://marigil-landing-page.vercel.app/",
    repo: "https://github.com/leonardosf98/marigil-landing-page",
  },
];

export function CardsCarousel() {
  const { t } = useTranslation();
  const slides = data.map((item) => (
    <Carousel.Slide key={item.id}>
      <Card {...item} />
    </Carousel.Slide>
  ));

  return (
    <Container size="xl" mb={rem(36)} id="projects">
      <Title ta={"center"} order={2} fw={600} mb={"lg"}>
        {t("projects.title")}
      </Title>
      <Carousel
        slideSize={{ base: "100%", sm: "50%" }}
        slideGap={{ base: rem(2), sm: "xl" }}
        align="start"
        slidesToScroll={1}
        withIndicators
        loop
        classNames={{
          controls: classes.controls,
          indicator: classes.indicator,
          indicators: classes.indicators,
        }}
      >
        {slides}
      </Carousel>
    </Container>
  );
}
