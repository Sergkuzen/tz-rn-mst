import {StyleSheet, Text, Pressable, PressableProps, StyleProp, ViewStyle} from 'react-native'
import {Paddings, Radius} from "@/constants/theme";

interface Props extends PressableProps {
  title: string,
  color?: 'default' | 'success',
  disabled?: boolean,
  style?: StyleProp<ViewStyle>,
}
export function Button({ title, style, disabled, color = 'default', ...props }: Props) {
  const combinedStyles = [
    style,
    styles.button,
    disabled ? buttonDisabled : undefined,
    buttonColors[color]
  ]

  return (
    <Pressable {...props} style={combinedStyles} disabled={disabled}>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  )
}

const buttonDisabled: StyleProp<ViewStyle> = {
  opacity: .8,
  pointerEvents: 'none'
}
const buttonColors = StyleSheet.create({
  default: {
    backgroundColor: '#0a76a4'
  },
  success: {
    backgroundColor: '#3aa10f'
  }
})
const styles = StyleSheet.create({
  button: {
    paddingHorizontal: Paddings._4,
    paddingVertical: Paddings._3,
    borderRadius: Radius.md,
  },
  title: {
    textAlign: 'center',
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  }
})