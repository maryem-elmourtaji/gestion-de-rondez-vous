import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getUserFromStorage } from '../utils/auth';
import { QrCode, CheckCircle, XCircle, AlertCircle, Pill } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function PharmacistScanner() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [prescriptionCode, setPrescriptionCode] = useState('');
  const [scannedPrescription, setScannedPrescription] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const currentUser = getUserFromStorage();
    if (!currentUser || currentUser.role !== 'pharmacist') {
      navigate('/login');
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  const handleScan = () => {
    setError('');
    setScannedPrescription(null);

    if (!prescriptionCode.trim()) {
      setError('الرجاء إدخال كود الوصفة الطبية');
      return;
    }

    // محاكاة مسح الوصفة الطبية
    // في التطبيق الحقيقي، هذا سيكون استدعاء لقاعدة البيانات
    const mockPrescription = {
      id: prescriptionCode,
      patientName: 'أحمد محمد',
      doctorName: 'د. أحمد محمود',
      date: new Date().toISOString(),
      medications: [
        { name: 'باراسيتامول 500mg', dosage: 'قرص واحد 3 مرات يومياً', duration: '5 أيام' },
        { name: 'أموكسيسيلين 500mg', dosage: 'كبسولة واحدة مرتين يومياً', duration: '7 أيام' }
      ],
      notes: 'تناول الدواء بعد الأكل',
      isValid: true
    };

    // محاكاة تأخير الشبكة
    setTimeout(() => {
      setScannedPrescription(mockPrescription);
    }, 500);
  };

  const handleDispense = () => {
    alert('تم صرف الوصفة بنجاح');
    setPrescriptionCode('');
    setScannedPrescription(null);
  };

  if (!user || user.role !== 'pharmacist') {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">ماسح الوصفات الطبية</h1>
          <p className="text-xl text-gray-600">مرحباً {user.name}</p>
        </div>

        {/* Scanner Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-6 h-6" />
              مسح الوصفة الطبية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <QrCode className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                <p className="text-gray-700 mb-4">
                  امسح رمز QR الموجود على الوصفة الطبية أو أدخل الكود يدوياً
                </p>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">كود الوصفة الطبية</label>
                <input
                  type="text"
                  value={prescriptionCode}
                  onChange={(e) => setPrescriptionCode(e.target.value)}
                  placeholder="أدخل كود الوصفة"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  dir="ltr"
                />
              </div>

              <Button
                onClick={handleScan}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
              >
                التحقق من الوصفة
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Scanned Prescription Details */}
        {scannedPrescription && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {scannedPrescription.isValid ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="text-green-600">وصفة طبية صالحة</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-red-600" />
                    <span className="text-red-600">وصفة طبية غير صالحة</span>
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">اسم المريض</p>
                    <p className="text-lg font-semibold text-gray-900">{scannedPrescription.patientName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">اسم الطبيب</p>
                    <p className="text-lg font-semibold text-gray-900">{scannedPrescription.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">تاريخ الوصفة</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {new Date(scannedPrescription.date).toLocaleDateString('ar-EG')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">رقم الوصفة</p>
                    <p className="text-lg font-semibold text-gray-900">{scannedPrescription.id}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Pill className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">الأدوية الموصوفة</h3>
                  </div>
                  <div className="space-y-4">
                    {scannedPrescription.medications.map((med, index) => (
                      <div key={index} className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">{med.name}</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p><span className="font-medium">الجرعة:</span> {med.dosage}</p>
                          <p><span className="font-medium">المدة:</span> {med.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {scannedPrescription.notes && (
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-gray-900 mb-1">ملاحظات:</p>
                    <p className="text-sm text-gray-700">{scannedPrescription.notes}</p>
                  </div>
                )}

                {scannedPrescription.isValid && (
                  <div className="flex gap-3">
                    <Button
                      onClick={handleDispense}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      صرف الأدوية
                    </Button>
                    <Button
                      onClick={() => {
                        setPrescriptionCode('');
                        setScannedPrescription(null);
                      }}
                      variant="outline"
                    >
                      إلغاء
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 p-6 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">تعليمات الاستخدام:</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• تأكد من صحة بيانات المريض قبل صرف الأدوية</li>
                <li>• تحقق من تاريخ صلاحية الوصفة الطبية</li>
                <li>• اشرح ل��مريض كيفية استخدام الأدوية بشكل صحيح</li>
                <li>• احتفظ بنسخة من الوصفة في السجلات</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
