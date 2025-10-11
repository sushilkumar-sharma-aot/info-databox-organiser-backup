import { BaseModal } from "../base-modal";
// Add Meta Tag Modal
interface AddMetaTagModalProps {
  isOpen: boolean;
  onClose: () => void;
  domain?: string;
  onNext?: () => void;
}

export const AddMetaTagModal: React.FC<AddMetaTagModalProps> = ({
  isOpen,
  onClose,
  domain,
  onNext,
}) => {
  const metaTag =
    '<meta name="infodatabox-domain-verification content=h2ybdssqdbtz />';

  const handleCopy = (): void => {
    navigator.clipboard.writeText(metaTag);
  };

  const handleVerify = (): void => {
    console.log("Verifying domain with meta tag");
    if (!onNext) return;
    onNext();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Verify Domain">
      <div className="mb-6">
        <h3 className="text-sm text-gray-600 mb-4">Verify {domain}</h3>
        <h2 className="text-xl font-semibold text-gray-900">Add a Meta Tag</h2>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm mb-3">
            <span className="font-semibold text-gray-900">Step 1 :</span>{" "}
            <span className="text-gray-600">
              Copy and paste this meta tag between the &lt;head&gt; and
              &lt;/head&gt; tags in the HTML file of the homepage of your
              website
            </span>
          </p>
          <div className="relative bg-gray-50 border border-gray-300 rounded-lg p-3 pr-12">
            <code className="text-xs text-gray-700 break-all">{metaTag}</code>
            <button
              onClick={handleCopy}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </button>
          </div>
        </div>

        <div>
          <p className="text-sm mb-3">
            <span className="font-semibold text-gray-900">Step 2 :</span>{" "}
            <span className="text-gray-600">
              Click on verify domain once you have updated the meta tag on the
              website
            </span>
          </p>
          <button
            onClick={handleVerify}
            className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium"
          >
            Verify domain
          </button>
        </div>
      </div>
    </BaseModal>
  );
};
