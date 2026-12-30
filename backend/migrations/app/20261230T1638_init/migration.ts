#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/f094a5e6c5fe8111682bdebfe4b77d0958e9588beae46411d514d8869b3f2fde/contract';
import endContract from '../../snapshots/f094a5e6c5fe8111682bdebfe4b77d0958e9588beae46411d514d8869b3f2fde/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Application',
        columns: [
          col('appliedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('courseId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('rejectionReason', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('reviewedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('reviewedById', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Application_status_check_9a526491',
            sql`"status" IN ('PENDING', 'APPROVED', 'REJECTED', 'WITHDRAWN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'CommissionRule',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('effectiveFrom', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('effectiveTo', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('rateBps', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'commission_rate_valid_range_4903dd81',
            sql`"rateBps" >= 0 AND "rateBps" <= 10000`,
          ),
          checkExpression(
            'commission_valid_date_range_ed3b850c',
            sql`"effectiveTo" IS NULL OR "effectiveTo" > "effectiveFrom"`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Course',
        columns: [
          col('capacity', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('categoryId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('durationMonths', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('institutionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('learningMode', 'text', {
            notNull: true,
            default: lit('IN_PERSON'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('monthlyFeePaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('proficiencyLevel', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('DRAFT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Course_learningMode_check_872fcc05',
            sql`"learningMode" IN ('IN_PERSON', 'ONLINE', 'BOTH')`,
          ),
          checkExpression(
            'Course_proficiencyLevel_check_5e35faef',
            sql`"proficiencyLevel" IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')`,
          ),
          checkExpression(
            'Course_status_check_ab8518c2',
            sql`"status" IN ('DRAFT', 'ACTIVE', 'INACTIVE', 'ARCHIVED')`,
          ),
          checkExpression(
            'course_capacity_positive_cbfc4b19',
            sql`"capacity" IS NULL OR "capacity" > 0`,
          ),
          checkExpression('course_duration_positive_8998adbb', sql`"durationMonths" > 0`),
          checkExpression('course_monthly_fee_non_negative_2b8da6cd', sql`"monthlyFeePaisa" >= 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'CourseSchedule',
        columns: [
          col('courseId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('dayOfWeek', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endDate', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('endTime', 'time', { notNull: true, codecRef: { codecId: 'pg/time-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('startDate', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('startTime', 'time', { notNull: true, codecRef: { codecId: 'pg/time-string@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'CourseSchedule_dayOfWeek_check_45d2c9c5',
            sql`"dayOfWeek" IN ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY')`,
          ),
          checkExpression(
            'course_schedule_valid_date_range_72a07b51',
            sql`"endDate" IS NULL OR "startDate" IS NULL OR "endDate" >= "startDate"`,
          ),
          checkExpression('course_schedule_valid_time_dde88cb9', sql`"startTime" < "endTime"`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Enrolment',
        columns: [
          col('applicationId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('endDate', 'date', { codecRef: { codecId: 'pg/date-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('startDate', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('ACTIVE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Enrolment_status_check_7337ba71',
            sql`"status" IN ('ACTIVE', 'COMPLETED', 'CANCELLED')`,
          ),
          checkExpression(
            'enrolment_valid_date_range_5299bb00',
            sql`"endDate" IS NULL OR "endDate" >= "startDate"`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'EnrolmentInstallment',
        columns: [
          col('amountPaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dueDate', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('enrolmentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('periodEnd', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('periodStart', 'date', { notNull: true, codecRef: { codecId: 'pg/date-string@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'EnrolmentInstallment_status_check_8beadfd8',
            sql`"status" IN ('PENDING', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'CANCELLED')`,
          ),
          checkExpression('installment_amount_positive_526dbf8a', sql`"amountPaisa" > 0`),
          checkExpression('installment_valid_period_a4b7382c', sql`"periodEnd" >= "periodStart"`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Institution',
        columns: [
          col('address', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('latitude', 'numeric', { codecRef: { codecId: 'pg/numeric-bignumber@1' } }),
          col('longitude', 'numeric', { codecRef: { codecId: 'pg/numeric-bignumber@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('website', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Institution_status_check_c6f7ba0e',
            sql`"status" IN ('PENDING', 'ACTIVE', 'SUSPENDED', 'REJECTED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'InstitutionPayout',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('institutionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('paidAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('payoutReference', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('totalAmountPaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'InstitutionPayout_status_check_e7149570',
            sql`"status" IN ('PENDING', 'PROCESSING', 'PAID', 'FAILED', 'CANCELLED')`,
          ),
          checkExpression('payout_total_positive_256c2122', sql`"totalAmountPaisa" > 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'InstitutionUser',
        columns: [
          col('assignedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('institutionId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'LearnerAvailability',
        columns: [
          col('dayOfWeek', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('endTime', 'time', { notNull: true, codecRef: { codecId: 'pg/time-string@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('startTime', 'time', { notNull: true, codecRef: { codecId: 'pg/time-string@1' } }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'LearnerAvailability_dayOfWeek_check_45d2c9c5',
            sql`"dayOfWeek" IN ('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY')`,
          ),
          checkExpression('learner_availability_valid_time_dde88cb9', sql`"startTime" < "endTime"`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'LearnerInterest',
        columns: [
          col('categoryId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('proficiencyLevel', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'LearnerInterest_proficiencyLevel_check_5e35faef',
            sql`"proficiencyLevel" IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'LearnerPreference',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('maxDistanceKm', 'numeric', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric-bignumber@1' },
          }),
          col('monthlyBudgetPaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('preferredLearningMode', 'text', {
            notNull: true,
            default: lit('BOTH'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'LearnerPreference_preferredLearningMode_check_e4a635a5',
            sql`"preferredLearningMode" IN ('IN_PERSON', 'ONLINE', 'BOTH')`,
          ),
          checkExpression('learner_budget_non_negative_7b287c2b', sql`"monthlyBudgetPaisa" >= 0`),
          checkExpression('learner_distance_non_negative_d9a0ea72', sql`"maxDistanceKm" >= 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'LearningCategory',
        columns: [
          col('categoryType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'LearningCategory_categoryType_check_b9430423',
            sql`"categoryType" IN ('INSTRUMENT', 'VOCAL', 'OTHER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Payment',
        columns: [
          col('amountPaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('commissionAmountPaisa', 'int8', {
            notNull: true,
            codecRef: { codecId: 'pg/int8@1' },
          }),
          col('commissionRateBps', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('gateway', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('gatewayFeePaisa', 'int8', { codecRef: { codecId: 'pg/int8@1' } }),
          col('gatewayReference', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('installmentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('institutionAmountPaisa', 'int8', {
            notNull: true,
            codecRef: { codecId: 'pg/int8@1' },
          }),
          col('paidAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('transactionReference', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('Payment_gateway_check_c3c75794', sql`"gateway" IN ('ESEWA', 'KHALTI')`),
          checkExpression(
            'Payment_status_check_eb2dfa4f',
            sql`"status" IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED')`,
          ),
          checkExpression('payment_amount_positive_526dbf8a', sql`"amountPaisa" > 0`),
          checkExpression(
            'payment_commission_rate_valid_23def19a',
            sql`"commissionRateBps" >= 0 AND "commissionRateBps" <= 10000`,
          ),
          checkExpression(
            'payment_gateway_fee_non_negative_2ccfd11d',
            sql`"gatewayFeePaisa" IS NULL OR "gatewayFeePaisa" >= 0`,
          ),
          checkExpression(
            'payment_split_amounts_non_negative_6ac9373f',
            sql`"commissionAmountPaisa" >= 0 AND "institutionAmountPaisa" >= 0`,
          ),
          checkExpression(
            'payment_split_matches_total_a4acbef5',
            sql`"commissionAmountPaisa" + "institutionAmountPaisa" = "amountPaisa"`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PaymentEvent',
        columns: [
          col('eventReference', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('eventType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('gateway', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('paymentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('processedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('processingStatus', 'text', {
            notNull: true,
            default: lit('RECEIVED'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('receivedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'PaymentEvent_gateway_check_c3c75794',
            sql`"gateway" IN ('ESEWA', 'KHALTI')`,
          ),
          checkExpression(
            'PaymentEvent_processingStatus_check_af729cb2',
            sql`"processingStatus" IN ('RECEIVED', 'PROCESSED', 'FAILED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'PayoutItem',
        columns: [
          col('amountPaisa', 'int8', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('paymentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('payoutId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('payout_item_amount_positive_526dbf8a', sql`"amountPaisa" > 0`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Review',
        columns: [
          col('comment', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('enrolmentId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('rating', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('review_rating_range_aa71e2ac', sql`"rating" >= 1 AND "rating" <= 5`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_role_check_5dafe661',
            sql`"role" IN ('LEARNER', 'INSTITUTION_REPRESENTATIVE', 'ADMIN')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Application',
        constraint: 'Application_userId_courseId_key',
        columns: ['userId', 'courseId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'CourseSchedule',
        constraint: 'CourseSchedule_courseId_dayOfWeek_startTime_endTime_key',
        columns: ['courseId', 'dayOfWeek', 'startTime', 'endTime'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Enrolment',
        constraint: 'Enrolment_applicationId_key',
        columns: ['applicationId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'EnrolmentInstallment',
        constraint: 'EnrolmentInstallment_enrolmentId_periodStart_key',
        columns: ['enrolmentId', 'periodStart'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Institution',
        constraint: 'Institution_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'InstitutionPayout',
        constraint: 'InstitutionPayout_payoutReference_key',
        columns: ['payoutReference'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'InstitutionUser',
        constraint: 'InstitutionUser_institutionId_userId_key',
        columns: ['institutionId', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'LearnerAvailability',
        constraint: 'LearnerAvailability_userId_dayOfWeek_startTime_endTime_key',
        columns: ['userId', 'dayOfWeek', 'startTime', 'endTime'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'LearnerInterest',
        constraint: 'LearnerInterest_userId_categoryId_key',
        columns: ['userId', 'categoryId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'LearnerPreference',
        constraint: 'LearnerPreference_userId_key',
        columns: ['userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'LearningCategory',
        constraint: 'LearningCategory_name_key',
        columns: ['name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_gateway_gatewayReference_key',
        columns: ['gateway', 'gatewayReference'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Payment',
        constraint: 'Payment_transactionReference_key',
        columns: ['transactionReference'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PaymentEvent',
        constraint: 'PaymentEvent_gateway_eventReference_key',
        columns: ['gateway', 'eventReference'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PayoutItem',
        constraint: 'PayoutItem_paymentId_key',
        columns: ['paymentId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Review',
        constraint: 'Review_enrolmentId_key',
        columns: ['enrolmentId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_courseId_idx_12f72d2a',
        columns: ['courseId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_reviewedById_idx_e2835478',
        columns: ['reviewedById'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Application',
        index: 'Application_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CommissionRule',
        index: 'CommissionRule_isActive_effectiveFrom_idx_6a10c3bf',
        columns: ['isActive', 'effectiveFrom'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Course',
        index: 'Course_categoryId_idx_15c304f2',
        columns: ['categoryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Course',
        index: 'Course_institutionId_idx_bab0e331',
        columns: ['institutionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CourseSchedule',
        index: 'CourseSchedule_courseId_dayOfWeek_idx_7d7524a2',
        columns: ['courseId', 'dayOfWeek'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'CourseSchedule',
        index: 'CourseSchedule_courseId_idx_12f72d2a',
        columns: ['courseId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EnrolmentInstallment',
        index: 'EnrolmentInstallment_enrolmentId_idx_1a6e9e0e',
        columns: ['enrolmentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'EnrolmentInstallment',
        index: 'EnrolmentInstallment_enrolmentId_status_idx_32601aff',
        columns: ['enrolmentId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'InstitutionPayout',
        index: 'InstitutionPayout_institutionId_idx_bab0e331',
        columns: ['institutionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'InstitutionPayout',
        index: 'InstitutionPayout_institutionId_status_idx_6d9d72b5',
        columns: ['institutionId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'InstitutionUser',
        index: 'InstitutionUser_institutionId_idx_bab0e331',
        columns: ['institutionId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'InstitutionUser',
        index: 'InstitutionUser_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LearnerAvailability',
        index: 'LearnerAvailability_userId_dayOfWeek_idx_3fb7021f',
        columns: ['userId', 'dayOfWeek'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LearnerAvailability',
        index: 'LearnerAvailability_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LearnerInterest',
        index: 'LearnerInterest_categoryId_idx_15c304f2',
        columns: ['categoryId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LearnerInterest',
        index: 'LearnerInterest_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payment',
        index: 'Payment_installmentId_idx_b38c685f',
        columns: ['installmentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Payment',
        index: 'Payment_status_idx_e98638ab',
        columns: ['status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentEvent',
        index: 'PaymentEvent_paymentId_idx_b2fe9a10',
        columns: ['paymentId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PaymentEvent',
        index: 'PaymentEvent_processingStatus_receivedAt_idx_ffbba971',
        columns: ['processingStatus', 'receivedAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'PayoutItem',
        index: 'PayoutItem_payoutId_idx_cce6e609',
        columns: ['payoutId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Application',
        foreignKey: {
          name: 'Application_courseId_fkey',
          columns: ['courseId'],
          references: { schema: 'public', table: 'Course', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Application',
        foreignKey: {
          name: 'Application_reviewedById_fkey',
          columns: ['reviewedById'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Application',
        foreignKey: {
          name: 'Application_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Course',
        foreignKey: {
          name: 'Course_categoryId_fkey',
          columns: ['categoryId'],
          references: { schema: 'public', table: 'LearningCategory', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Course',
        foreignKey: {
          name: 'Course_institutionId_fkey',
          columns: ['institutionId'],
          references: { schema: 'public', table: 'Institution', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'CourseSchedule',
        foreignKey: {
          name: 'CourseSchedule_courseId_fkey',
          columns: ['courseId'],
          references: { schema: 'public', table: 'Course', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Enrolment',
        foreignKey: {
          name: 'Enrolment_applicationId_fkey',
          columns: ['applicationId'],
          references: { schema: 'public', table: 'Application', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'EnrolmentInstallment',
        foreignKey: {
          name: 'EnrolmentInstallment_enrolmentId_fkey',
          columns: ['enrolmentId'],
          references: { schema: 'public', table: 'Enrolment', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'InstitutionPayout',
        foreignKey: {
          name: 'InstitutionPayout_institutionId_fkey',
          columns: ['institutionId'],
          references: { schema: 'public', table: 'Institution', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'InstitutionUser',
        foreignKey: {
          name: 'InstitutionUser_institutionId_fkey',
          columns: ['institutionId'],
          references: { schema: 'public', table: 'Institution', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'InstitutionUser',
        foreignKey: {
          name: 'InstitutionUser_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LearnerAvailability',
        foreignKey: {
          name: 'LearnerAvailability_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LearnerInterest',
        foreignKey: {
          name: 'LearnerInterest_categoryId_fkey',
          columns: ['categoryId'],
          references: { schema: 'public', table: 'LearningCategory', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LearnerInterest',
        foreignKey: {
          name: 'LearnerInterest_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LearnerPreference',
        foreignKey: {
          name: 'LearnerPreference_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Payment',
        foreignKey: {
          name: 'Payment_installmentId_fkey',
          columns: ['installmentId'],
          references: { schema: 'public', table: 'EnrolmentInstallment', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PaymentEvent',
        foreignKey: {
          name: 'PaymentEvent_paymentId_fkey',
          columns: ['paymentId'],
          references: { schema: 'public', table: 'Payment', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayoutItem',
        foreignKey: {
          name: 'PayoutItem_payoutId_fkey',
          columns: ['payoutId'],
          references: { schema: 'public', table: 'InstitutionPayout', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'PayoutItem',
        foreignKey: {
          name: 'PayoutItem_paymentId_fkey',
          columns: ['paymentId'],
          references: { schema: 'public', table: 'Payment', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Review',
        foreignKey: {
          name: 'Review_enrolmentId_fkey',
          columns: ['enrolmentId'],
          references: { schema: 'public', table: 'Enrolment', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
