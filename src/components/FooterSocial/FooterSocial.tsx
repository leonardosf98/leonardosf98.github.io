import { Container, Group, ActionIcon, rem, Text } from "@mantine/core";
import {
  IconBrandLinkedin,
  IconBrandGithub,
  IconDeviceDesktopCode,
} from "@tabler/icons-react";
import classes from "./FooterSocial.module.css";
import { useTranslation } from "react-i18next";

export function FooterSocial() {
  const { t } = useTranslation();
  return (
    <footer className={classes.footer}>
      <Container className={classes.inner}>
        <div>
          <Group>
            <IconDeviceDesktopCode size={28} />
            <Text>{t("header.siteTitle")}</Text>
          </Group>
          <Text size="xs" c="dimmed" mt={4}>
            © {new Date().getFullYear()} Leonardo Souza. {t("footer.rights")}
          </Text>
        </div>
        <Group
          gap={"md"}
          className={classes.links}
          justify="flex-end"
          wrap="nowrap"
        >
          <ActionIcon
            size="lg"
            color="gray"
            variant="subtle"
            component="a"
            href="https://www.linkedin.com/in/leonardo-sf98/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin
              style={{ width: rem(30), height: rem(30) }}
              stroke={1.5}
            />
          </ActionIcon>
          <ActionIcon
            size="lg"
            color="gray"
            variant="subtle"
            component="a"
            href="https://github.com/leonardosf98"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <IconBrandGithub
              style={{ width: rem(30), height: rem(30) }}
              stroke={1.5}
            />
          </ActionIcon>
        </Group>
      </Container>
    </footer>
  );
}
