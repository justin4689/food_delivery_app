import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { Colors, Fonts, Radius } from '@/constants/theme';

type TextFieldProps = Omit<TextInputProps, 'style'> & {
  icon?: IconName;
  /** Shows the check mark of the kit once the value is valid. */
  valid?: boolean;
  onClear?: () => void;
  trailing?: ReactNode;
};

export function TextField({ icon, valid, onClear, trailing, secureTextEntry, ...input }: TextFieldProps) {
  const [hidden, setHidden] = useState(true);
  return (
    <View style={styles.box}>
      {icon ? <Icon name={icon} style={styles.icon} /> : null}
      <TextInput
        placeholderTextColor={Colors.placeholder}
        selectionColor={Colors.primary}
        accessibilityLabel={input.placeholder}
        {...input}
        secureTextEntry={secureTextEntry && hidden}
        style={styles.input}
      />
      {secureTextEntry && input.value ? (
        <Pressable
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          onPress={() => setHidden((value) => !value)}>
          <Icon name="eye" color={hidden ? Colors.icon : Colors.primary} />
        </Pressable>
      ) : null}
      {valid ? <Icon name="check-circle" /> : null}
      {onClear && input.value ? (
        <Pressable hitSlop={10} accessibilityRole="button" accessibilityLabel="Clear" onPress={onClear}>
          <Icon name="clear" />
        </Pressable>
      ) : null}
      {trailing}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: 44,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.field,
    borderCurve: 'continuous',
    backgroundColor: Colors.background,
  },
  icon: { marginLeft: -4, marginRight: 12 },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingVertical: 0,
    fontFamily: Fonts.regular,
    fontSize: 14,
    color: Colors.ink,
  },
});
