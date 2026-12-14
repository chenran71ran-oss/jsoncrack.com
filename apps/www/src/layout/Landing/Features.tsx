import React from "react";
import {
  Container,
  Flex,
  Title,
  Text,
  Paper,
  Center,
  Badge,
  ThemeIcon,
  SimpleGrid,
} from "@mantine/core";
import { FaBolt, FaToolbox } from "react-icons/fa";
import { IoImages, IoShieldCheckmark } from "react-icons/io5";
import { MdOutlineFormatIndentIncrease, MdOutlineGeneratingTokens } from "react-icons/md";
import { TbTransformFilled } from "react-icons/tb";
import { VscJson } from "react-icons/vsc";

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const features: FeatureItem[] = [
  {
    title: "JSON 可视化",
    description:
      "输入数据，实时生成交互式关系图或树形视图。",
    icon: <FaBolt size={20} />,
    color: "yellow",
  },
  {
    title: "格式转换",
    description:
      "将 JSON 转为 CSV，或将 YAML、XML 等格式转为 JSON。",
    icon: <TbTransformFilled size={20} />,
    color: "orange",
  },
  {
    title: "格式化与校验",
    description:
      "整理 JSON 缩进，检查数据格式并定位错误。",
    icon: <MdOutlineFormatIndentIncrease size={20} />,
    color: "green",
  },
  {
    title: "生成类型定义",
    description: "从数据生成 TypeScript 接口、Go 结构体或 Rust 类型。",
    icon: <MdOutlineGeneratingTokens size={20} />,
    color: "grape",
  },
  {
    title: "生成 JSON Schema",
    description:
      "根据数据生成 JSON Schema，也可用现有规则校验数据。",
    icon: <VscJson size={20} />,
    color: "cyan",
  },
  {
    title: "查询与筛选",
    description: "用 jq 或 JSONPath 筛选数据，查看查询结果。",
    icon: <FaToolbox size={20} />,
    color: "teal.5",
  },
  {
    title: "导出图片",
    description:
      "以 PNG、JPEG 或 SVG 格式保存图表，方便分享。",
    icon: <IoImages size={20} />,
    color: "blue.4",
  },
  {
    title: "本地处理",
    description: "编辑器在浏览器中解析数据并绘制图表。",
    icon: <IoShieldCheckmark size={20} />,
    color: "gray",
  },
];

export const Features = () => {
  return (
    <Container component="section" id="features" fluid py={80}>
      <Container size="xl">
        <Center>
          <Badge
            fw="600"
            tt="none"
            variant="outline"
            c="blue.7"
            color="blue.3"
            bg="blue.0"
            size="lg"
          >
            功能
          </Badge>
        </Center>
        <Title
          c="black"
          order={2}
          px="lg"
          fz={{
            base: 26,
            xs: 32,
            sm: 42,
          }}
          fw={600}
          mb={15}
          style={{ textAlign: "center" }}
        >
          从图中探索数据
        </Title>
        <Title
          order={3}
          fw={500}
          c="gray.7"
          px="lg"
          mx="auto"
          ta="center"
          mb={50}
          fz={{ base: 16, sm: 18 }}
          w={{ base: "100%", xs: "80%", sm: "60%", md: "40%" }}
        >
          支持 JSON、YAML、CSV 和 XML。
        </Title>

        <SimpleGrid
          cols={{
            base: 1,
            xs: 2,
            md: 4,
          }}
          spacing="xl"
        >
          {features.map((feature, index) => (
            <Paper key={index} bg="gray.0" p="lg" radius="md">
              <Flex gap="sm" align="center" justify="center" direction="column">
                <ThemeIcon radius="xl" size="xl" variant="light" color={feature.color}>
                  {feature.icon}
                </ThemeIcon>
                <Title fw={500} ta="center" c="gray.9" order={3}>
                  {feature.title}
                </Title>
                <Text fz="sm" c="gray.8">
                  {feature.description}
                </Text>
              </Flex>
            </Paper>
          ))}
        </SimpleGrid>
      </Container>
    </Container>
  );
};
