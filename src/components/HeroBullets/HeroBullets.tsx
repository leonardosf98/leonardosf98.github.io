import {
  Container,
  Title,
  Flex,
  List,
  ThemeIcon,
  rem,
} from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import classes from "./HeroBullets.module.css";
import fcamaraPhoto from "../../assets/story/fcamara.webp";
import tccPhoto from "../../assets/story/tcc-presentation.webp";
import ipbPhoto from "../../assets/story/ipb-student-card.webp";
import { useTranslation } from "react-i18next";

const storyPhotos = [
  { id: "fcamara", src: fcamaraPhoto, position: "center top" },
  { id: "tcc", src: tccPhoto, position: "center 30%" },
  { id: "ipb", src: ipbPhoto, position: "center" },
];

export function HeroBullets() {
  const { t } = useTranslation();

  return (
    <Container size="lg">
      <Flex direction="column" align={"center"} mb={80}>
        <div className={classes.inner} id="about">
          <div className={classes.content}>
            <Title className={classes.title}>
              {t("hero.title")}{" "}
              <span className={classes.highlight}>{t("hero.titleSpan")}</span>{" "}
              <br /> {t("hero.titleLastPart")}
            </Title>
            <List
              mt={30}
              spacing="sm"
              size="sm"
              icon={
                <ThemeIcon size={20} radius="xl">
                  <IconCheck
                    style={{ width: rem(12), height: rem(12) }}
                    stroke={1.5}
                  />
                </ThemeIcon>
              }
            >
              <List.Item>
                <b>{t("hero.bulletOneTitle")} - </b>
                {t("hero.bulletOneContent")}
              </List.Item>
              <List.Item>
                <b>{t("hero.bulletTwoTitle")} - </b>
                {t("hero.bulletTwoContent")}
              </List.Item>
              <List.Item>
                <b>{t("hero.bulletThreeTitle")} - </b>
                {t("hero.bulletThreeContent")}
              </List.Item>
            </List>
          </div>
          <div className={classes.story}>
            {storyPhotos.map((photo) => (
              <figure
                key={photo.id}
                className={classes.photo}
                data-slot={photo.id}
              >
                <img
                  src={photo.src}
                  alt={t(`hero.story.${photo.id}`)}
                  style={{ objectPosition: photo.position }}
                  loading="lazy"
                />
                <figcaption>{t(`hero.story.${photo.id}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Flex>
    </Container>
  );
}
