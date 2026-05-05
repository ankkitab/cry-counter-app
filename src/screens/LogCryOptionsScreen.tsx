import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CRY_TYPE_OPTIONS } from '../constants/cryTypes';
import type { CryType } from '../storage/cryStorage';
import type { RootStackParamList } from '../navigation/types';
import { useCryLog } from '../context/CryLogContext';

type Props = NativeStackScreenProps<RootStackParamList, 'LogCryOptions'>;

function feedbackForType(type: CryType, skipped: boolean): { title: string; message: string } {
  switch (type) {
    case 'soft':
      if (skipped) {
        return {
          title: 'Gentle is enough',
          message:
            "It's okay to cry. We saved this as a soft cry—no details needed unless you want them next time.",
        };
      }
      return {
        title: 'Soft counts',
        message:
          "It's okay to cry. This moment matters, even when it feels quiet or small.",
      };
    case 'ugly':
      return {
        title: 'Big feelings belong here',
        message:
          "It's okay to cry. Thank you for being honest—we've saved this one as an ugly cry.",
      };
    case 'major':
      return {
        title: "You're so allowed to fall apart sometimes",
        message:
          "It's okay to cry. Crash-outs are exhausting—this one's logged so you don't have to hold it alone.",
      };
    default:
      return { title: 'Saved', message: 'Moment logged.' };
  }
}

export default function LogCryOptionsScreen({ navigation }: Props) {
  const { logCryToday } = useCryLog();
  const [selected, setSelected] = useState<CryType>('soft');
  const [saving, setSaving] = useState(false);
  const finishingRef = useRef(false);

  const finish = useCallback(
    async (type: CryType, skipped: boolean) => {
      if (finishingRef.current) return;
      finishingRef.current = true;
      setSaving(true);
      try {
        await logCryToday(type);
        const { title, message } = feedbackForType(type, skipped);
        Alert.alert(title, message, [
          { text: 'Back home', onPress: () => navigation.goBack() },
        ]);
      } finally {
        finishingRef.current = false;
        setSaving(false);
      }
    },
    [logCryToday, navigation],
  );

  const onSkip = () => void finish('soft', true);
  const onSaveSelection = () => void finish(selected, false);

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.greeting}>It's okay to cry.</Text>
        <Text style={styles.blurb}>
          Your feelings deserve room. Optionally, pick what this moment felt
          like—we'll{' '}
          <Text style={styles.bold}>default to soft cry</Text> when you skip.
        </Text>

        <Text style={styles.sectionLabel}>How did it land? (optional)</Text>

        <View style={styles.optionList}>
          {CRY_TYPE_OPTIONS.map((opt) => {
            const isSelected = selected === opt.type;
            return (
              <Pressable
                key={opt.type}
                onPress={() => setSelected(opt.type)}
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected }}
                style={({ pressed }) => [
                  styles.row,
                  isSelected && styles.rowSelected,
                  pressed && styles.rowPressed,
                ]}
              >
                <Text style={styles.rowEmoji} accessible={false}>
                  {opt.emoji}
                </Text>
                <Text style={styles.rowLabel}>{opt.label}</Text>
                {isSelected ? (
                  <Text style={styles.check} accessible={false}>
                    ✓
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {saving ? (
          <View style={styles.savingBanner}>
            <ActivityIndicator color="#C7709C" />
            <Text style={styles.savingText}>Saving…</Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.secondaryBtn,
              (pressed || saving) && styles.btnPressed,
            ]}
            onPress={onSkip}
            disabled={saving}
            accessibilityRole="button"
            accessibilityLabel="Skip extras and save as soft cry"
          >
            <Text style={styles.secondaryBtnText}>Skip — soft cry</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.primaryBtn,
              (pressed || saving) && styles.primaryBtnPressed,
            ]}
            onPress={onSaveSelection}
            disabled={saving}
            accessibilityRole="button"
            accessibilityLabel="Save with selected cry type"
          >
            <Text style={styles.primaryBtnText}>Save this moment</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFF8FA',
  },
  scroll: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#5C3D4D',
    marginBottom: 14,
    textAlign: 'center',
  },
  blurb: {
    fontSize: 16,
    lineHeight: 24,
    color: '#7A6570',
    marginBottom: 28,
    textAlign: 'center',
  },
  bold: {
    fontWeight: '700',
    color: '#69606A',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: '#A08090',
    marginBottom: 12,
  },
  optionList: {
    gap: 12,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#F5D6E2',
  },
  rowSelected: {
    borderColor: '#E8A0BF',
    backgroundColor: '#FFF5F8',
  },
  rowPressed: {
    opacity: 0.9,
  },
  rowEmoji: {
    fontSize: 26,
    marginRight: 14,
    minWidth: 36,
    textAlign: 'center',
  },
  rowLabel: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#5C3D4D',
  },
  check: {
    fontSize: 18,
    fontWeight: '800',
    color: '#C7709C',
  },
  savingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    justifyContent: 'center',
  },
  savingText: {
    fontSize: 15,
    color: '#887C84',
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#E8A0BF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.86,
  },
  primaryBtnText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8BFCE',
    backgroundColor: '#FFFFFF',
    marginBottom: 4,
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8A6780',
  },
  btnPressed: {
    opacity: 0.88,
  },
});
