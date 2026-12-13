package com.prolearner.all.service;

import com.prolearner.all.dto.ConfigurationDTO;
import com.prolearner.all.entity.Configuration;
import com.prolearner.all.repository.ConfigurationRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ConfigurationService {

    private final ConfigurationRepository configurationRepo;

    public ConfigurationService(ConfigurationRepository configurationRepo) {
        this.configurationRepo = configurationRepo;
    }

    public void saveGeneralConfiguration(ConfigurationDTO configuration) {
        update("LIBRARY_NAME", configuration.getLibraryName());
        update("FINE_PER_DAY", String.valueOf(configuration.getFinePerDay()));
        update("DAYS_FOR_EXPIRE", String.valueOf(configuration.getDaysForExpire()));
        update("DAYS_FOR_OUTDATED", String.valueOf(configuration.getDaysForOutdated()));
        update("DAYS_BEFORE_NEXT_FEE_SUBMIT", String.valueOf(configuration.getDaysBeforeNextFeeSubmit()));
        update("PAGE_LIMIT", String.valueOf(configuration.getPageLimit()));
        update("MINIMUM_DAYS_FOR_DATE_ADJUSTMENT", String.valueOf(configuration.getMinimumDaysForDateAdjustment()));
        update("PAGE_SORTING", configuration.getPageSorting());
        update("UPDATE_FULL_DETAIL", String.valueOf(configuration.getUpdateFullDetail()));
        update("EXEMPT_WEEKEND", String.valueOf(configuration.getExemptWeekend()));
        update("ENABLE_OFFER", String.valueOf(configuration.getEnableOffer()));
        update("OFFER_NAME", String.valueOf(configuration.getOfferName()));
        update("OFFER_START_DATE", String.valueOf(configuration.getOfferStartDate()));
        update("OFFER_END_DATE", String.valueOf(configuration.getOfferEndDate()));
        update("OFFER_VALIDITY_MONTHS", String.valueOf(configuration.getOfferValidityMonths()));
    }

    public void saveManagerConfiguration(ConfigurationDTO configuration) {

        update("ONLINE_ADMISSION_ENABLED",
                String.valueOf(configuration.getOnlineAdmissionEnabled()));

        update("MANAGER_LOGIN_ENABLE",
                String.valueOf(configuration.getManagerLoginEnable()));

        update("MANAGER_CAN_UPDATE_EXPENSES",
                String.valueOf(configuration.getManagerCanUpdateExpenses()));

        update("MANAGER_CAN_UPDATE_CASH_EXPENSES",
                String.valueOf(configuration.getManagerCanUpdateCashExpenses()));

        update("MANAGER_CAN_UPDATE_ONLINE_EXPENSES",
                String.valueOf(configuration.getManagerCanUpdateOnlineExpenses()));
    }

    public void saveStudentConfiguration(ConfigurationDTO configuration) {

        update("STUDENT_LOGIN_ENABLED",
                String.valueOf(configuration.getStudentLoginEnabled()));

        update("STUDENT_DETAIL_UPDATE_ENABLE",
                String.valueOf(configuration.getStudentDetailUpdateEnable()));

        update("STUDENT_FEE_UPDATE_ENABLE",
                String.valueOf(configuration.getStudentFeeUpdateEnable()));

        update("STUDENT_SEAT_UPDATE_ENABLE",
                String.valueOf(configuration.getStudentSeatUpdateEnable()));

        update("STUDENT_ADD_COMPLAINT_ENABLE",
                String.valueOf(configuration.getStudentAddComplaintEnable()));

        update("STUDENT_VIEW_PENDING_APPROVAL_ENABLE",
                String.valueOf(configuration.getStudentViewPendingApprovalEnable()));

        update("STUDENT_CANCEL_PENDING_REQUEST_ENABLE",
                String.valueOf(configuration.getStudentCancelPendingRequestEnable()));
    }

    private void update(String property, String value) {

        Configuration configuration = configurationRepo.findById(property)
                .orElseThrow(() ->
                        new RuntimeException("Configuration not found: " + property));

        configuration.setValue(value);

        configurationRepo.save(configuration);
    }

    public int getDaysForOutdated() {
        return Integer.parseInt(
                configurationRepo.findByProperty("DAYS_FOR_OUTDATED")
                        .orElseThrow(() -> new RuntimeException("Configuration not found"))
                        .getValue()
        );
    }

    public boolean getManagerLoginEnable() {
        return Boolean.parseBoolean(
                configurationRepo.findByProperty("MANAGER_LOGIN_ENABLE")
                        .orElseThrow(() -> new RuntimeException("Configuration not found"))
                        .getValue()
        );
    }

    public boolean getStudentLoginEnable() {
        return Boolean.parseBoolean(
                configurationRepo.findByProperty("STUDENT_LOGIN_ENABLED")
                        .orElseThrow(() -> new RuntimeException("Configuration not found"))
                        .getValue()
        );
    }

    public String getOfferName() {
        return configurationRepo.findByProperty("OFFER_NAME")
                        .orElseThrow(() -> new RuntimeException("Configuration not found"))
                        .getValue();
    }

    @Transactional
    public void resetConfiguration() {

        List<Configuration> configurations =
                configurationRepo.findAll();

        configurations.forEach(configuration ->
                configuration.setValue(
                        configuration.getDefaultValue()
                )
        );

        configurationRepo.saveAll(configurations);
    }
}
