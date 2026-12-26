import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Colors, Gutter } from '@/constants/theme';

type SuccessDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  action: string;
  onAction: () => void;
};

export function SuccessDialog({ visible, title, message, action, onAction }: SuccessDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onAction}>
      <View style={styles.scrim}>
        <View style={styles.dialog} accessibilityViewIsModal>
          <Icon name="success" size={34} />
          <AppText variant="title" center style={styles.title}>
            {title}
          </AppText>
          <AppText variant="caption" center>
            {message}
          </AppText>
          <Pressable
            testID="dialog-action"
            hitSlop={12}
            accessibilityRole="button"
            onPress={onAction}
            style={styles.action}>
            <AppText variant="section" color={Colors.primary} style={styles.actionText}>
              {action}
            </AppText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, padding: Gutter, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.scrim },
  dialog: {
    width: '100%',
    maxWidth: 360,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
    borderRadius: 12,
    borderCurve: 'continuous',
    backgroundColor: Colors.surface,
  },
  title: { marginTop: 12, marginBottom: 4 },
  action: { marginTop: 16 },
  actionText: { fontSize: 14 },
});
