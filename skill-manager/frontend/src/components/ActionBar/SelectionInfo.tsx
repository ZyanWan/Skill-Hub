interface SelectionInfoProps {
  count: number
}

export function SelectionInfo({ count }: SelectionInfoProps) {
  return (
    <div className="text-sm text-muted-foreground">
      已选中: <span className="font-medium text-foreground">{count}</span> 个技能
    </div>
  )
}
