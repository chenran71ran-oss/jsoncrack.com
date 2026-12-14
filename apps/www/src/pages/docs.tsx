import React from "react";
import Head from "next/head";
import {
  Anchor,
  Badge,
  Code,
  Container,
  Divider,
  Paper,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { CodeHighlight } from "@mantine/code-highlight";
import styled from "styled-components";
import { generateNextSeo } from "next-seo/pages";
import { SEO } from "../constants/seo";
import Layout from "../layout/PageLayout";

const StyledFrame = styled.iframe`
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  width: 100%;
  height: 420px;
`;

const iframeExample = `<iframe
  id="json-crack-embed"
  src="https://json.chenran71ran.cc/widget"
  width="100%"
  height="600"
  style="border: none;"
></iframe>`;

const fetchExample = `<iframe
  id="json-crack-embed"
  src="https://json.chenran71ran.cc/widget?json=https://catfact.ninja/fact"
  width="100%"
  height="600"
  style="border: none;"
></iframe>`;

const postMessageExample = `const iframe = document.getElementById("json-crack-embed");

// Wait for the widget to signal it's ready
window.addEventListener("message", (event) => {
  if (event.data === "json-crack-embed") {
    // Widget is ready — send data
    iframe.contentWindow.postMessage({
      json: JSON.stringify({ hello: "world" }),
      options: {
        theme: "light",
        direction: "DOWN"
      }
    }, "*");
  }
});`;

const reactInstall = "npm install jsoncrack-react";

const Docs = () => {
  return (
    <Layout>
      <Head>
        {generateNextSeo({
          ...SEO,
          title: "嵌入文档 | JSON Crack",
          description:
            "用 iframe、postMessage API 或 React 组件把 JSON Crack 嵌入网站。",
          canonical: "https://json.chenran71ran.cc/docs",
        })}
      </Head>
      <Container size="md" py={60}>
        <Stack gap={12} mb={48}>
          <Title order={1} c="gray.9" fz={{ base: 28, sm: 36 }}>
            嵌入文档
          </Title>
          <Text c="gray.6" fz={18} maw={600}>
            可通过 iframe、postMessage API 或 React 组件在应用中使用 JSON Crack。
          </Text>
        </Stack>

        <Stack gap={40}>
          {/* React Component */}
          <Paper bg="white" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
            <Stack gap="md">
              <Badge variant="light" color="violet" size="lg" radius="sm" w="fit-content">
                React 组件
              </Badge>
              <Text c="gray.7" fz={15} lh={1.7}>
                在 React 项目中安装{" "}
                <Anchor
                  href="https://www.npmjs.com/package/jsoncrack-react"
                  target="_blank"
                  fz={15}
                >
                  jsoncrack-react
                </Anchor>{" "}
                即可直接配置组件属性和回调。完整 API 和最新文档见 npm 页面。
              </Text>
              <CodeHighlight
                language="bash"
                code={reactInstall}
                copyLabel="复制到剪贴板"
                copiedLabel="已复制到剪贴板"
                withCopyButton
                styles={{ codeHighlight: { borderRadius: 8 } }}
              />
            </Stack>
          </Paper>

          {/* Method 1: Basic iframe */}
          <Paper bg="white" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
            <Stack gap="md">
              <Badge variant="light" color="blue" size="lg" radius="sm" w="fit-content">
                1. 嵌入 iframe
              </Badge>
              <Text c="gray.7" fz={15} lh={1.7}>
                在页面中添加指向 <Code>/widget</Code> 的 iframe，即可显示交互式关系图。
              </Text>
              <CodeHighlight
                language="html"
                code={iframeExample}
                copyLabel="复制到剪贴板"
                copiedLabel="已复制到剪贴板"
                withCopyButton
                styles={{ codeHighlight: { borderRadius: 8 } }}
              />
            </Stack>
          </Paper>

          {/* Method 2: Fetch from URL */}
          <Paper bg="white" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
            <Stack gap="md">
              <Badge variant="light" color="blue" size="lg" radius="sm" w="fit-content">
                2. 从网址加载数据
              </Badge>
              <Text c="gray.7" fz={15} lh={1.7}>
                将数据网址作为 <Code>json</Code> 参数传入即可自动加载并显示数据。此方法适用于嵌入组件和
                <Anchor href="/editor?json=https://catfact.ninja/fact" fz={15}>
                  编辑器
                </Anchor>。
              </Text>
              <CodeHighlight
                language="html"
                code={fetchExample}
                copyLabel="复制到剪贴板"
                copiedLabel="已复制到剪贴板"
                withCopyButton
                styles={{ codeHighlight: { borderRadius: 8 } }}
              />
              <StyledFrame
                title="从网址加载数据示例"
                src="https://codepen.io/AykutSarac/embed/KKBpWVR?default-tab=html%2Cresult"
                loading="eager"
              />
            </Stack>
          </Paper>

          {/* Method 3: postMessage API */}
          <Paper bg="white" p={{ base: "md", sm: "xl" }} radius="lg" withBorder>
            <Stack gap="md">
              <Badge variant="light" color="blue" size="lg" radius="sm" w="fit-content">
                3. postMessage API
              </Badge>
              <Text c="gray.7" fz={15} lh={1.7}>
                使用{" "}
                <Anchor
                  href="https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage"
                  target="_blank"
                  fz={15}
                >
                  postMessage API
                </Anchor>{" "}
                可随时更新组件中的 JSON 数据和显示选项。
              </Text>

              <Paper
                bg="yellow.0"
                p="sm"
                radius="md"
                withBorder
                bd="1px solid var(--mantine-color-yellow-3)"
              >
                <Text c="gray.8" fz={14} lh={1.7}>
                  <Text span fw={600}>
                    注意：
                  </Text>{" "}
                  iframe 必须在脚本标签<b>之前</b>定义。组件就绪后会将 <Code>id</Code> 发给父页面。请在收到这条消息后再发送数据。
                </Text>
              </Paper>

              <CodeHighlight
                language="javascript"
                code={postMessageExample}
                copyLabel="复制到剪贴板"
                copiedLabel="已复制到剪贴板"
                withCopyButton
                styles={{ codeHighlight: { borderRadius: 8 } }}
              />

              <Title order={4} c="gray.8" mt="xs">
                消息参数
              </Title>
              <Table
                withTableBorder
                withColumnBorders
                styles={{
                  table: { borderRadius: 8, overflow: "hidden" },
                }}
              >
                <Table.Thead bg="gray.0">
                  <Table.Tr>
                    <Table.Th c="gray.7">属性</Table.Th>
                    <Table.Th c="gray.7">类型</Table.Th>
                    <Table.Th c="gray.7">说明</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  <Table.Tr>
                    <Table.Td>
                      <Code>json</Code>
                    </Table.Td>
                    <Table.Td>
                      <Code>string</Code>
                    </Table.Td>
                    <Table.Td>要绘制的 JSON 字符串</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td>
                      <Code>options.theme</Code>
                    </Table.Td>
                    <Table.Td>
                      <Code>&quot;light&quot; | &quot;dark&quot;</Code>
                    </Table.Td>
                    <Table.Td>图表配色</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td>
                      <Code>options.direction</Code>
                    </Table.Td>
                    <Table.Td>
                      <Code>
                        &quot;RIGHT&quot; | &quot;DOWN&quot; | &quot;LEFT&quot; | &quot;UP&quot;
                      </Code>
                    </Table.Td>
                    <Table.Td>
                      布局方向（默认值：<Code>RIGHT</Code>）
                    </Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>

              <StyledFrame
                title="发送消息示例"
                src="https://codepen.io/AykutSarac/embed/rNrVyWP?default-tab=html%2Cresult"
                loading="lazy"
              />

              <Divider my="xs" />

              <Title order={4} c="gray.8">
                在页面加载时发送数据
              </Title>
              <StyledFrame
                title="页面加载示例"
                src="https://codepen.io/AykutSarac/embed/QWBbpqx?default-tab=html%2Cresult"
                loading="lazy"
              />
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Layout>
  );
};

export default Docs;
