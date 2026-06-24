from rest_framework import serializers
from .models import SlabRate
from .models import *
from .models import TdsNatureOfPayment
from rest_framework import serializers
from tallycore.models import *
import json
from django.db import transaction

class SlabRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = SlabRate
        fields = ['id', 'classification', 'greater_than', 'rate_upto', 'taxability', 'gst_rate']
        
class ClassificationSerializer(serializers.ModelSerializer):
    slab_rate = SlabRateSerializer(
        many=True,
        source="slab_rates",   # ✅ from related_name
        required=False
    )

    class Meta:
        model = Classification
        fields = "__all__"

    def validate(self, attrs):
        gst_rate_source = attrs.get("gst_rate_source")
        slab_rate = self.initial_data.get("slab_rate")

        # Only validate when user specifies slab rates manually
        if gst_rate_source == "Specify Slab Based Rates":
            if not slab_rate or len(slab_rate) == 0:
                raise serializers.ValidationError({
                    "slab_rate": "Slab rates are required when GST rate source is 'Specify Slab Based Rates'."
                })

        return attrs

    def create(self, validated_data):
        slab_rates = validated_data.pop("slab_rates", [])

        classification = Classification.objects.create(**validated_data)

        for slab in slab_rates:
            SlabRate.objects.create(
                classification=classification,
                **slab
            )

        return classification
        
class StateSerializer(serializers.ModelSerializer):
    class Meta:
        model = State
        fields = ["id", "name"]
        
class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Country
        fields = ["id", "name"]
        
class CompanySerializer(serializers.ModelSerializer):
    state_name = serializers.CharField(source="state.name", read_only=True)
    country_name = serializers.CharField(source="country.name", read_only=True)

    class Meta:
        model = Company
        fields = ["id","data_path","name","mailing_name","address",
            "state","state_name","country","country_name","pincode","telephone","mobile","fax", 
            "email", "website","base_currency_symbol","formal_name","financial_year_start",
            "books_start_date",
        ]

class CompanyFeaturesSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyFeatures
        fields = "__all__"
        
class GSTDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = GSTDetails
        fields = "__all__" 
        
class GSTRateDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = GSTRateDetails
        fields = "__all__"
        
class GSTClassificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Classification
        fields = "__all__" 
        
class GSTSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = GSTSettings
        fields = "__all__"
        
class TdsNatureOfPaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = TdsNatureOfPayment
        fields = "__all__"
        
class ClassificationSerializer1(serializers.ModelSerializer):
    slab_rate = SlabRateSerializer(many=True, required=False)

    class Meta:
        model = Classification
        fields = '__all__'

class GroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = Group
        fields = '__all__'
        
class TDSDeductorDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = TDSDeductorDetails
        fields = "__all__"
        
class TDSPersonResponsibleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = TDSPersonResponsibleDetail
        fields = "__all__" 

class TdsPersonResponsibleSerializer(serializers.ModelSerializer):
    state = StateSerializer(read_only=True)
    class Meta:
        model = TDSPersonResponsibleDetail
        fields = "__all__"
 
class TCSCollectorDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = TCSCollectorDetails
        fields = "__all__"
        
class TCSPersonResponsibleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = TCSPersonResponsibleDetail
        fields = "__all__"

class VATDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = VATDetails
        fields = "__all__"
        
class VATTaxRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = VATTaxRate
        fields = "__all__"

class ExciseDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExciseDetails
        fields = '__all__'

class ExciseTariffDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExciseTariffDetail
        fields = '__all__'
        
class ServiceTaxDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceTaxDetails
        fields = '__all__'
        
class ServiceTaxRateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceTaxRate
        fields = '__all__'
        
class PayrollStatutoryDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = PayrollStatutoryDetails
        fields = '__all__'

class MerchantProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = MerchantProfile
        fields = '__all__'
        
class CompanyAddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyAddress
        fields = '__all__'
        
class ListofGroupsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ListofGroups
        fields = '__all__'

class StockGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockGroup
        fields = '__all__'
    
class TDSDetailSerialiser(serializers.ModelSerializer):
    class Meta:
        model = TdsDetails
        fields = '__all__'

class TDSDetailsHistorySerialiser(serializers.ModelSerializer):
    class Meta:
        model = TdsDetailsHistory
        fields = '__all__'

class EmployeeCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeeCategory
        fields = '__all__'
        
class EmployeeGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployeeGroup
        fields = '__all__'

class EmployeeTransactionSerializer(serializers.ModelSerializer):
    tran_bank_name = serializers.PrimaryKeyRelatedField(
        queryset=BankName.objects.all(),
        allow_null=True,
        required=False
    )
    class Meta:
        model = EmployeeTransaction
        fields = '__all__'

class EmployeeBankSerializer(serializers.ModelSerializer):
    transaction = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = EmployeeBank
        fields = '__all__'

class EmployeeSalarySerializer(serializers.ModelSerializer):

    class Meta:
        model = EmployeeSalary
        fields = '__all__'

class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = '__all__'

class EmployeeUniqueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = ['emp_number']

class PayheadSerializer(serializers.ModelSerializer):
    class Meta:
        model = PayHead
        fields = '__all__'

class EmployeeGroupSalarySerializer(serializers.ModelSerializer):

    class Meta:
        model = EmployeeGroupSalary
        fields = '__all__'
        
class PriceLevelSerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceLevel
        fields = "__all__"

class PriceListSerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceList
        fields = "__all__"
        
class PLTdsNatureOfPaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = TdsNatureOfPayment
        fields = "__all__"
        
class PLTdsDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model = TdsDetails
        fields = "__all__"

class PLTdsDetailsHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TdsDetailsHistory
        fields = "__all__"
        
class SlabRateSerializerForGST(serializers.ModelSerializer):
    greaterthan = serializers.DecimalField(
        max_digits=10, decimal_places=2, source="greater_than"
    )
    up_to = serializers.DecimalField(
        max_digits=10, decimal_places=2, source="rate_upto"
    )
    rate = serializers.DecimalField(
        max_digits=5, decimal_places=2, source="gst_rate", allow_null=True
    )

    class Meta:
        model = SlabRate
        fields = ("greaterthan", "up_to", "taxability", "rate")

class ClassificationSerializerForGST(serializers.ModelSerializer):
    gst_slabs = SlabRateSerializerForGST(
        many=True,
        source="slab_rates",
        required=False
    )

    class Meta:
        model = Classification
        fields = "__all__"

    def validate(self, attrs):
        gst_rate_source = attrs.get("gst_rate_source")
        slabs = self.initial_data.get("gst_slabs")

        if gst_rate_source == "specify_slab_based_rates":
            if not slabs or len(slabs) == 0:
                raise serializers.ValidationError({
                    "gst_slabs": "Slab rates are required when slab-based GST is selected."
                })

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        slab_rates = validated_data.pop("slab_rates", [])

        classification = Classification.objects.create(**validated_data)

        for slab in slab_rates:
            SlabRate.objects.create(
                classification=classification,
                **slab
            )

        return classification

class IntrastateThresholdSerializer(serializers.ModelSerializer):
    class Meta:
        model = IntrastateThreshold
        fields = "__all__"
        
class UQCSerializer(serializers.ModelSerializer):
    class Meta:
        model = UQC
        fields = "__all__"
        
class SlabRatesSerializer(serializers.ModelSerializer):
    class Meta:
        model = SlabRate
        fields = "__all__"        

class ClassificationsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Classification
        fields = [
            "id",
            "name",
            "hsn_source",
            "hsn_code",
            "hsn_description",
            "gst_rate_source",
            "gst_classification",
            "taxability_type",
            "gst_rate",
        ]
        
class UQCsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UQC
        fields = ['id', 'name'] 
        
class StockSlabRatesSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockSlabRate
        fields = "__all__"

class StockGroupsSerializer(serializers.ModelSerializer):
    slab_rate = SlabRatesSerializer(many=True, read_only=True)
    hsn_gst_classification = serializers.PrimaryKeyRelatedField(
        queryset=Classification.objects.all(), allow_null=True, required=False)
    gst_classification = serializers.PrimaryKeyRelatedField(
        queryset=Classification.objects.all(), allow_null=True, required=False)

    class Meta:
        model = StockGroup
        fields = "__all__"  
        
class UnitsSerializer(serializers.ModelSerializer):
    first_unit_name = serializers.SerializerMethodField()
    second_unit_name = serializers.SerializerMethodField()
    uqc_name = serializers.CharField(source="uqc.name", read_only=True)

    class Meta:
        model = Unit
        fields = [
            "id",
            "type",

        
            "symbol",
            "formal_name",
            "uqc",
            "uqc_name",
            "decimal_places",

        
            "first_unit",
            "first_unit_name",
            "second_unit",
            "second_unit_name",
            "conversion_factor",
        ]

    def get_first_unit_name(self, obj):
        if obj.first_unit:
            return obj.first_unit.formal_name or obj.first_unit.symbol
        return None

    def get_second_unit_name(self, obj):
        if obj.second_unit:
            return obj.second_unit.formal_name or obj.second_unit.symbol
        return None

class StockGodownsSerializer(serializers.ModelSerializer):
    under_name = serializers.CharField(
        source="under.name", read_only=True
    )

    class Meta:
        model = StockGodown
        fields = ["id", "name", "under", "under_name"]

class StockItemAllocationsSerializer(serializers.ModelSerializer):
    class Meta:
        model = StockItemAllocation
        fields = [
            "godown",
            "qty",
            "rate",
            "per",
            "amount"
        ]

class StockitemslabRatessSerializer(serializers.ModelSerializer):
    id = serializers.IntegerField(required=False)

    class Meta:
        model = StockitemslabRates
        fields = [
            "id",
            "greater_than",
            "rate_upto",
            "taxability",
            "gst_rate",
        ]
        
class StockItemSerializer(serializers.ModelSerializer):
    allocations = StockItemAllocationsSerializer(many=True, required=False)
    slab_rates = StockitemslabRatessSerializer(many=True, required=False)

    class Meta:
        model = StockItem
        fields = "__all__"

    def create(self, validated_data):
        allocations_data = validated_data.pop("allocations", [])
        slab_rates_data = validated_data.pop("slab_rates", [])

        with transaction.atomic():

            # 1️CREATE STOCK ITEM
            stock_item = StockItem.objects.create(**validated_data)

            # UPDATE ALLOCATIONS (NULL → stock_item)
            StockItemAllocation.objects.filter(
                stock_item__isnull=True
            ).update(stock_item=stock_item)

            # UPDATE SLAB RATES (NULL → stock_item) 
            StockitemslabRates.objects.filter(
                stock_item__isnull=True
            ).update(stock_item=stock_item)

        return stock_item

class VoucherTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = VoucherType
        fields = ['id', 'name']

class ScenarioSerializer(serializers.ModelSerializer):
    include = serializers.PrimaryKeyRelatedField(many=True, queryset=VoucherType.objects.all(), required=False)
    exclude = serializers.PrimaryKeyRelatedField(many=True, queryset=VoucherType.objects.all(), required=False)
    
    class Meta:
        model = Scenario
        fields = ['id', 'name', 'include_actuals', 'include', 'exclude']

class ListOfbudgetsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ListOfbudgets
        fields = ['id', 'name']

class BudjetSerializer(serializers.ModelSerializer):
    under_name = serializers.CharField(source='under.name', read_only=True)
    group_name_display = serializers.CharField(source='group_name.name', read_only=True)
    account_name_display = serializers.CharField(source='account_name.mailing_name', read_only=True)
    
    class Meta:
        model = Budjet
        fields = '__all__'

# JJ
class BankNameSerializer(serializers.ModelSerializer):
    class Meta:
        model = BankName
        fields = '__all__'

class LedgerSerialiser(serializers.ModelSerializer):
    slab_reates = serializers.PrimaryKeyRelatedField(
        queryset = SlabRate.objects.all(),
        many=True,
        required=False
    )

    class Meta:
        model=Ledger
        fields='__all__'