export interface PropDoc {
  default: string;
  description: string;
  name: string;
  required?: boolean;
  type: string;
}

export const PropsTable = ({
  description,
  id = "props",
  props,
  title = "Props",
}: {
  description?: string;
  id?: string;
  props: PropDoc[];
  title?: string;
}) => (
  <section className="flex scroll-mt-24 flex-col gap-4" id={id}>
    <div>
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {description && (
        <p className="text-muted-foreground mt-1 text-sm">{description}</p>
      )}
    </div>

    <div className="bg-card overflow-x-auto rounded-2xl border">
      <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-muted/40 border-b text-xs font-semibold tracking-tight">
            <th className="px-4 py-3.5">Prop</th>
            <th className="px-4 py-3.5">Type</th>
            <th className="px-4 py-3.5">Default</th>
            <th className="px-4 py-3.5">Description</th>
            <th className="px-4 py-3.5 text-right">Required</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {props.map((prop) => (
            <tr
              className="hover:bg-muted/25 align-top transition-colors"
              key={prop.name}
            >
              <td className="px-4 py-3.5 whitespace-nowrap">
                <code className="bg-muted/80 text-foreground rounded-md border px-2 py-0.5 font-mono text-xs font-medium">
                  {prop.name}
                </code>
              </td>
              <td className="px-4 py-3.5 whitespace-nowrap">
                <code className="bg-muted/60 text-blue-600 dark:text-blue-400 rounded-md border px-2 py-0.5 font-mono text-xs">
                  {prop.type}
                </code>
              </td>
              <td className="px-4 py-3.5 whitespace-nowrap">
                <code className="bg-muted/60 text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-xs">
                  {prop.default}
                </code>
              </td>
              <td className="text-muted-foreground min-w-[16rem] px-4 py-3.5 text-[13px] leading-relaxed">
                {prop.description}
              </td>
              <td className="px-4 py-3.5 text-right whitespace-nowrap">
                <span
                  className={
                    prop.required
                      ? "rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-600 dark:text-blue-400"
                      : "text-muted-foreground font-mono text-xs"
                  }
                >
                  {prop.required ? "Yes" : "No"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
