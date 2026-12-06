import { Carousel } from "@mantine/carousel";
import wordle from "../../assets/wordle.png";
import prRiskTier from "../../assets/pr-risk-tier.png";
import lex from "../../assets/lex.gif";
import agroraculum from "../../assets/agroraculum.png";
import karaokeQueue from "../../assets/karaoke-queue.png";
import marigilLandingPage from "../../assets/marigil-landing-page.png";
import brewspot from "../../assets/brewspot.png";

import { Paper, Text, Title, Button, rem, Group } from "@mantine/core";
import { useTranslation } from "react-i18next";
import classes from "./CardsCarousel.module.css";
import { Container } from "@mantine/core";

interface CardProps {
  image: string;
  title: string;
  category: string;
  imagePosition?: string;
  link?: string;
  website?: string;
  repo?: string;
}

function Card({ image, title, category, imagePosition, link, website, repo }: CardProps) {
  const { t } = useTranslation();
  return (
    <Paper
      shadow="md"
      p="xl"
      radius="md"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.55)), url(${image})`,
        backgroundPosition: imagePosition ?? "center",
      }}
      className={classes.card}
    >
      <div>
        <Text className={classes.category} size="xs">
          {category}
        </Text>
        <Title order={3} className={classes.title}>
          {title}
        </Title>
      </div>
      <Group>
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
    image: brewspot,
    title: "BrewSpot",
    category: "Flutter - Supabase - SQLite offline - AdMob",
    imagePosition: "left center",
    link: "https://play.google.com/store/apps/details?id=dev.leonardosouza.brewspot",
    website: "https://brewspot.leonardosouza.dev/",
  },
  {
    image: agroraculum,
    title: "AgrOraculum",
    category: "Vue 3 - FastAPI - NDVI/EVI - Mapas",
    imagePosition: "center",
    link: "https://agroraculum.leonardosouza.dev/",
  },
  {
    image: marigilLandingPage,
    title: "Mari Gil — Landing Page",
    category: "Nuxt 4 - Vue 3 - Tailwind - TikTok Shop UGC",
    imagePosition: "center top",
    link: "https://marigil-landing-page.vercel.app/",
    repo: "https://github.com/leonardosf98/marigil-landing-page",
  },
  {
    image: karaokeQueue,
    title: "Karaoke Queue",
    category: "React - Vite - Express - YouTube",
    imagePosition: "center top",
    link: "https://karaoke-queue-zeta.vercel.app/",
  },
  {
    image: lex,
    title: "AWS Lex & Python",
    category: "Python - Vue - AWS",
    repo: "https://github.com/leonardosf98/lex_python",
  },
  {
    image: wordle,
    title: "Wordle",
    category: "Javascript Vanilla - HTML - CSS",
    link: "https://wordle-leonardosf.vercel.app/",
    repo: "https://github.com/leonardosf98/wordle",
  },
  {
    image: prRiskTier,
    title: "PR Risk Tier",
    category: "Python - GitHub Actions - CI/CD",
    imagePosition: "center",
    repo: "https://github.com/leonardosf98/pr-risk-tier",
  },
];

export function CardsCarousel() {
  const { t } = useTranslation();
  const slides = data.map((item) => (
    <Carousel.Slide key={item.title}>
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
        classNames={{ indicator: classes.indicator, indicators: classes.indicators }}
      >
        {slides}
      </Carousel>
    </Container>
  );
}
