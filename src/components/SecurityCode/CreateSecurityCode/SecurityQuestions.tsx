import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import SelectInput from '@/components/Inputs/Select';
import Button from '@/components/Button';
import Text from '@/components/Text';
import TextInput from '@/components/Inputs/TextInput';
import ScreenWrapper from '@/styles/ScreenWrapper';
import useListSecurityQuestions from '@/hooks/useListSecurityQuestions';

export default function SecurityQuestions({
  onSubmit,
}: {
  onSubmit: (answers: Array<{ question: string; answer: string }>) => void;
}) {
  const { securityQuestions, isLoading } = useListSecurityQuestions();

  const [answers, setAnswers] = useState([
    {
      question: '',
      answer: '',
    },
    {
      question: '',
      answer: '',
    },
    {
      question: '',
      answer: '',
    },
  ]);

  const questionList = securityQuestions?.filter(
    (item) => !answers.some((ans) => ans.question === item.id),
  );

  const list = [1, 2, 3];

  const isValid = answers.filter((item) => item.question && item.answer).length === 3;

  const handleQuestionSelect = (index: number, value: string, type: 'question' | 'answer') => {
    const listItem = answers;
    listItem[index - 1] = {
      ...listItem[index - 1],
      ...(type === 'question' ? { question: value } : { answer: value }),
    };
    setAnswers([...listItem]);
  };

  const getMySelected = (index: number) => {
    const selectedQ = answers[index - 1]
      ? securityQuestions?.find((item) => item.id === answers[index - 1].question)
      : null;

    if (selectedQ) return [...(questionList || []), selectedQ];
    return questionList || [];
  };

  return isLoading ? (
    <ScreenWrapper style={{ flex: 1, justifyContent: 'center', height: 300 }}>
      <ActivityIndicator size="large" />
    </ScreenWrapper>
  ) : (
    <View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text weight={600} style={{ marginBottom: 6 }}>
            Select Any 3 Security Questions
          </Text>
          <Text fontSize={12} style={{ lineHeight: 18 }}>
            Use the dropdown to select any 3 question you will like answer.{' '}
            <Text color="primary" style={{ marginRight: 20, lineHeight: 18 }}>
              Note that these questions you select will be asked whenever you need to do a PIN
              reset.
            </Text>
          </Text>
        </View>

        {questionList && questionList?.length && (
          <View style={styles.questionsContainer}>
            {list.map((item) => (
              <View style={styles.questionItem} key={item}>
                <Text weight={600} style={{ marginBottom: 15 }}>
                  Question {item}
                </Text>
                <View>
                  <SelectInput
                    placeholder={`Select Question ${item}`}
                    onChange={(value) => handleQuestionSelect(item, value, 'question')}
                    options={getMySelected(item)?.map(({ id, question }) => ({
                      label: question,
                      value: id,
                      key: id,
                    }))}
                    value={answers[item - 1] ? answers[item - 1].question : ''}
                  />
                  <View style={[styles.answerWrapper]}>
                    <TextInput
                      placeholder="Answer here"
                      onChangeText={(value) => handleQuestionSelect(item, value, 'answer')}
                      value={answers[item - 1] ? answers[item - 1].answer : ''}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>

      <View>
        <Button text="Continue" onPress={() => onSubmit(answers)} disabled={!isValid} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {},
  header: {
    marginBottom: 50,
  },
  refreshIcon: {
    width: 16,
    height: 16,
  },
  questionsContainer: {},
  questionItem: { marginBottom: 24 },
  answerWrapper: {
    marginTop: 5,
    height: 66,
  },
});
