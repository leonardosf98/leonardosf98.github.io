import {
  Container,
  Group,
  Text,
  ActionIcon,
  rem,
  Menu,
  Burger,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "./HeaderSimple.module.css";
import {
  IconDeviceDesktopCode,
  IconBrandLinkedin,
  IconBrandGithub,
} from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "pt", flag: "🇧🇷", label: "Português" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
];

export function HeaderSimple() {
  const { t, i18n } = useTranslation();
  const [opened, { toggle, close }] = useDisclosure(false);

  const linksLocal = [
    { link: "#about", label: t("header.links.about") },
    { link: "#skills", label: t("header.links.skills") },
    { link: "#experience", label: t("header.links.experience") },
    { link: "#projects", label: t("header.links.projects") },
  ];

  const currentLanguage =
    languages.find((lang) => i18n.language?.startsWith(lang.code)) ??
    languages[1];

  return (
    <header className={classes.header}>
      <Container size="md" className={classes.inner}>
        <a href="#" className={classes.brand}>
          <IconDeviceDesktopCode size={28} />
          <Text>{t("header.siteTitle")}</Text>
        </a>
        <Group gap={5} visibleFrom="sm">
          {linksLocal.map((link) => (
            <a key={link.link} href={link.link} className={classes.link}>
              {link.label}
            </a>
          ))}
        </Group>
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

          <Menu shadow="md" width={150}>
            <Menu.Target>
              <ActionIcon
                size="lg"
                color="gray"
                variant="subtle"
                aria-label={t("header.language")}
              >
                <span style={{ fontSize: 18 }}>{currentLanguage.flag}</span>
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              {languages.map((lang) => (
                <Menu.Item
                  key={lang.code}
                  onClick={() => i18n.changeLanguage(lang.code)}
                >
                  {lang.flag} {lang.label}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>

          <Menu shadow="md" width={200} opened={opened} onClose={close}>
            <Menu.Target>
              <Burger
                opened={opened}
                onClick={toggle}
                hiddenFrom="sm"
                size="sm"
                aria-label="Menu"
              />
            </Menu.Target>
            <Menu.Dropdown>
              {linksLocal.map((link) => (
                <Menu.Item key={link.link} component="a" href={link.link}>
                  {link.label}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Container>
    </header>
  );
}
